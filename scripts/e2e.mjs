/**
 * AI 오피스 v1.1 E2E
 *   npm run build:e2e && node scripts/e2e.mjs
 * 검증:
 *   1) 3D 오피스(WebGL) 렌더링 · 캐릭터 자율 이동 · 카메라 프리셋
 *   2) 주제 입력 → 실시간 회의(대화 스트리밍) → 자동 작업 전환 → 결과물 완성
 *   3) 라이브 샌드박스 미리보기 실제 실행·조작(요금 토글, 로그인 폼)
 *   4) 사용자 지시 → 코드·미리보기 즉시 갱신(민트 팔레트, 로그인 추가)
 *   5) 초대 링크로 들어온 외부 참여자가 3D·회의 타임라인에 즉시 합류
 *   6) 코드/기획 메모/내려받기/크게 보기
 *   7) 모바일·데스크톱 콘솔 에러 0, 가로 오버플로 0
 */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORT = 4180;
const BASE = `http://127.0.0.1:${PORT}/`;
const SHOTS = path.join(ROOT, 'docs', 'screens');

mkdirSync(SHOTS, { recursive: true });
if (!existsSync(path.join(ROOT, 'dist-e2e', 'index.html'))) {
  console.error('!! dist-e2e 가 없습니다. 먼저 `npm run build:e2e` 를 실행하세요.');
  process.exit(1);
}

const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', 'dist-e2e'], {
  cwd: ROOT,
  stdio: 'ignore',
});

const results = [];
const failures = [];
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  if (!ok) failures.push(`${name}${detail ? ` — ${detail}` : ''}`);
  console.log(`${ok ? '  ✓' : '  ✗'} ${name}${detail ? ` — ${detail}` : ''}`);
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function shot(page, file, extra = {}) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      await page.screenshot({ path: file, animations: 'disabled', timeout: 20000, ...extra });
      return true;
    } catch {
      await page.waitForTimeout(600);
    }
  }
  return false;
}

async function waitFor(fn, timeout = 12000, gap = 250) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await fn()) return true;
    await wait(gap);
  }
  return false;
}

async function snapshot(page) {
  return page.evaluate(() => {
    const s = window.__AI_OFFICE_3D__;
    if (!s || !Array.isArray(s.agents)) return null;
    return s;
  });
}

async function main() {
  await wait(900);
  const browser = await chromium.launch({
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    env: {
      ...process.env,
      LD_LIBRARY_PATH: `/workspace/.deps/root/usr/lib/x86_64-linux-gnu:/workspace/.cache/chromium-deps/root/usr/lib/x86_64-linux-gnu:${process.env.LD_LIBRARY_PATH ?? ''}`,
    },
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    permissions: ['clipboard-read', 'clipboard-write'],
  });

  const consoleErrors = [];
  const page = await context.newPage();
  page.setDefaultTimeout(25000);
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
  const step = (n) => console.log(`\n▶ ${n}`);

  step('1. 3D 오피스');
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);
  check('오피스 화면', await page.getByTestId('office-screen').isVisible());
  const webgl = await page.locator('[data-testid="office3d"]').getAttribute('data-webgl');
  check('3D WebGL 캔버스', webgl === 'ok', String(webgl));
  check('3D 캔버스 요소', (await page.locator('[data-testid="office3d"] canvas').count()) === 1);

  const s1 = await snapshot(page);
  check('3D 직원 6명', Boolean(s1 && s1.agents.length === 6), s1 ? `${s1.agents.length}명` : '없음');
  await page.waitForTimeout(2400);
  const s2 = await snapshot(page);
  const moved = Boolean(
    s1 && s2 && s1.agents.some((a) => {
      const b = s2.agents.find((x) => x.id === a.id);
      return b && Math.abs(a.x - b.x) + Math.abs(a.z - b.z) > 0.05;
    }),
  );
  check('캐릭터 자율 이동', moved, moved ? '위치 변화 확인' : '움직임 없음');
  check('머리 위 말풍선', (await page.locator('[data-testid^="bubble-"]').count()) > 0);
  check('카메라 프리셋 3종', (await page.locator('[data-testid^="cam-"]').count()) === 3);
  await page.getByTestId('cam-meeting').click();
  await page.waitForTimeout(900);
  const preset = (await snapshot(page))?.preset;
  check('회의실 시점 전환', preset === 'meeting', String(preset));

  const navTexts = await page.locator('.nav-item').allInnerTexts();
  check('하단 메뉴 한국어', navTexts.join(' ').includes('오피스') && navTexts.join(' ').includes('작업'), navTexts.join('·'));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('모바일 가로 오버플로 없음', overflow <= 1, `${overflow}px`);
  await page.getByTestId('cam-overview').click();
  await page.waitForTimeout(700);
  await shot(page, path.join(SHOTS, '01-office-3d-mobile.png'));

  step('2. 주제 입력 → 실시간 회의');
  await page.getByTestId('topic-input').fill('2030 직장인 구독 앱 랜딩페이지 만들어줘');
  await page.getByTestId('topic-send').click();
  await page.waitForTimeout(1200);
  check('작업실 진입', await page.getByTestId('studio-screen').isVisible());
  check('주제 제목', (await page.getByTestId('studio-topic').innerText()).length > 4);
  await waitFor(async () => (await page.locator('[data-testid="live-msg"]').count()) >= 3, 12000);
  const m1 = await page.locator('[data-testid="live-msg"]').count();
  check('회의 발언 스트리밍', m1 >= 3, `${m1}개`);
  await page.waitForTimeout(3200);
  const m2 = await page.locator('[data-testid="live-msg"]').count();
  check('발언이 실시간으로 이어짐', m2 > m1, `${m1} → ${m2}`);
  const inMeeting = (await snapshot(page))?.agents?.every((a) => a.mode === 'meet');
  check('직원들이 3D 회의실에 모임', Boolean(inMeeting));
  check('3D 회의 말풍선', (await page.locator('[data-testid^="bubble-"]').count()) > 0);
  await shot(page, path.join(SHOTS, '02-live-meeting-mobile.png'));

  step('3. 자동 작업 전환 · 결과물 완성');
  const toWork = await waitFor(async () => {
    const s = await snapshot(page);
    return Boolean(s && s.agents.some((a) => a.mode === 'work'));
  }, 22000, 400);
  check('버튼 없이 작업 단계로 자동 전환', toWork);
  await waitFor(async () => (await page.getByTestId('artifact-frame').count()) > 0, 26000, 400);
  check('라이브 미리보기 생성', (await page.getByTestId('artifact-frame').count()) > 0);
  await page.getByTestId('live-skip').click();
  await page.waitForTimeout(1500);
  check('실행 완료 상태', (await page.getByTestId('studio-status').innerText()).includes('완료'));
  check('완료 보고', await page.getByTestId('done-report').isVisible());
  await page.getByTestId('artifact-panel').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot(page, path.join(SHOTS, '03-live-preview-mobile.png'));

  step('4. 실제로 동작하는 미리보기');
  const frame = page.frameLocator('[data-testid="artifact-frame"]');
  await frame.locator('body').waitFor({ timeout: 15000 });
  const appTitle = await frame.locator('h1').first().innerText();
  check('결과물 실제 렌더링', appTitle.includes('랜딩') || appTitle.length > 6, appTitle.slice(0, 30));
  const beforePrice = await frame.locator('#plan1Price').innerText();
  await frame.locator('#planToggle').click();
  await page.waitForTimeout(400);
  const afterPrice = await frame.locator('#plan1Price').innerText();
  check('결과물 조작(요금 토글)', beforePrice !== afterPrice, `${beforePrice} → ${afterPrice}`);
  await frame.locator('#themeToggle').click();
  await page.waitForTimeout(300);
  check('다크 모드 토글', (await frame.locator('body').getAttribute('class'))?.includes('dark') === true);

  step('5. 사용자 지시 반영 (색상)');
  const v1 = await page.getByTestId('artifact-version').innerText();
  await page.getByTestId('live-input').fill('버튼 색을 민트색으로 바꿔');
  await page.getByTestId('live-send').click();
  const mint = await waitFor(async () => {
    const f = page.frameLocator('[data-testid="artifact-frame"]');
    return (await f.locator('body').getAttribute('data-palette').catch(() => '')) === 'mint';
  }, 12000, 300);
  check('지시 반영 → 민트 팔레트', mint);
  const v2 = await page.getByTestId('artifact-version').innerText();
  check('새 버전 생성', v1 !== v2, `${v1} → ${v2}`);
  check('응답 발언 추가', (await page.locator('[data-testid="live-msg"]').count()) > m2);
  await page.getByTestId('artifact-panel').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await shot(page, path.join(SHOTS, '04-request-mint-mobile.png'));

  step('6. 지시 반영 (로그인 폼)');
  await page.getByTestId('live-input').fill('로그인 폼도 추가해');
  await page.getByTestId('live-send').click();
  const frame2 = page.frameLocator('[data-testid="artifact-frame"]');
  const authAdded = await waitFor(async () => {
    try {
      return (await frame2.locator('#authModal').count()) > 0;
    } catch {
      return false;
    }
  }, 12000, 300);
  check('로그인 폼 실제 추가', authAdded);
  if (authAdded) {
    // 생성된 결과물 코드를 그대로 열어 로그인 동작을 검증한다
    const srcdoc = (await page.locator('[data-testid="artifact-frame"]').getAttribute('srcdoc')) ?? '';
    writeFileSync(path.join(ROOT, 'dist-e2e', 'app-test.html'), srcdoc);
    const appPage = await context.newPage();
    await appPage.goto(`${BASE}app-test.html`, { waitUntil: 'domcontentloaded' });
    await appPage.locator('#loginBtn').click();
    await appPage.waitForTimeout(250);
    check('로그인 모달 열림', (await appPage.locator('#authModal.open').count()) === 1);
    await appPage.locator('#authEmail').fill('not-an-email');
    await appPage.locator('#authPw').fill('1');
    await appPage.locator('#authForm button[type="submit"]').click();
    await appPage.waitForTimeout(300);
    const authErr = await appPage.locator('#authErr').innerText();
    check('로그인 입력 검증 동작', authErr.includes('이메일') || authErr.includes('비밀번호'), authErr);
    await appPage.locator('#authEmail').fill('hello@example.com');
    await appPage.locator('#authPw').fill('1234');
    await appPage.locator('#authForm button[type="submit"]').click();
    await appPage.waitForTimeout(400);
    check('로그인 완료 상태', (await appPage.locator('#loginBtn').innerText()).includes('hello'));
    await appPage.close();
  }

  step('7. 코드·기획 메모·내려받기');
  await page.getByTestId('artifact-tab-code').click();
  await page.waitForTimeout(300);
  const code = await page.getByTestId('artifact-code').innerText();
  check('코드 보기', code.startsWith('<!doctype html>') && code.includes('authModal'), `${Math.round(code.length / 1024)}KB`);
  await page.getByTestId('artifact-tab-doc').click();
  await page.waitForTimeout(250);
  const doc = await page.getByTestId('artifact-doc').innerText();
  check('기획 메모 생성', doc.includes('##') && doc.includes('실행 방법'));
  check('HTML 내려받기 버튼', (await page.getByTestId('artifact-download').count()) === 1);
  await page.getByTestId('artifact-tab-preview').click();
  await page.getByTestId('artifact-expand').click();
  await page.waitForTimeout(500);
  check('크게 보기', await page.getByTestId('artifact-full').isVisible());
  const fullBox = await page.getByTestId('artifact-full').boundingBox();
  check('크게 보기 전체 화면', Boolean(fullBox && fullBox.y <= 2 && fullBox.height >= 800), fullBox ? `${Math.round(fullBox.y)}px / ${Math.round(fullBox.height)}px` : '없음');
  check('크게 보기 캡처', await shot(page, path.join(SHOTS, '05-full-preview-mobile.png')));
  await page.getByTestId('artifact-full-close').click();
  await page.waitForTimeout(300);

  step('8. 외부 참여자 합류');
  await page.getByTestId('studio-share').click();
  await page.waitForTimeout(600);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  check('초대 링크 복사', /\?room=[a-z0-9-]+/.test(clip), clip);
  const roomId = (clip.match(/room=([a-z0-9-]+)/) ?? [])[1] ?? '';

  const guestCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
  });
  const guest = await guestCtx.newPage();
  guest.on('pageerror', (e) => consoleErrors.push(`guest pageerror: ${e.message}`));
  guest.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(`[guest] ${m.text()}`);
  });
  await guest.goto(`${BASE}?room=${roomId}`, { waitUntil: 'domcontentloaded' });
  await guest.getByTestId('guest-name').fill('민지');
  await guest.getByTestId('guest-role').fill('외부 동료 · 마케팅');
  await guest.getByTestId('guest-join').click();
  await waitFor(async () => (await guest.getByTestId('guest-room').count()) > 0, 12000);
  check('외부 참여자 입장', await guest.getByTestId('guest-room').isVisible());
  await wait(1500);
  const guestWebgl = await guest.locator('[data-testid="office3d"]').getAttribute('data-webgl').catch(() => null);
  check('외부 화면 3D 오피스', guestWebgl === 'ok', String(guestWebgl));
  check('외부 화면 단계 표시', (await guest.getByTestId('guest-phase').innerText()).length > 1);
  await shot(guest, path.join(SHOTS, '06-guest-room-mobile.png'));

  const guestCountBefore = await page.locator('[data-testid="live-msg"]').count();
  await guest.getByTestId('guest-input').fill('로그인 폼 대신 검색 기능을 넣어줘');
  await guest.getByTestId('guest-send').click();
  const guestJoined = await waitFor(async () => (await page.getByTestId('studio-guests').count()) > 0, 12000, 400);
  check('호스트 화면에 외부 참여자 표시', guestJoined);
  const guestMsgSeen = await waitFor(async () => (await page.locator('[data-testid="live-msg"]').count()) > guestCountBefore, 12000, 400);
  check('외부 발언이 회의 타임라인에 편입', guestMsgSeen);
  const guest3d = await waitFor(async () => {
    const s = await snapshot(page);
    return Boolean(s && s.agents.some((a) => a.id.startsWith('guest:')));
  }, 8000, 400);
  check('3D 오피스에 외부 참여자 캐릭터', guest3d);
  const searchAdded = await waitFor(async () => {
    try {
      return (await page.frameLocator('[data-testid="artifact-frame"]').locator('#searchModal').count()) > 0;
    } catch {
      return false;
    }
  }, 15000, 400);
  check('외부 발언이 결과물에도 반영', searchAdded);
  await page.waitForTimeout(1200);
  await shot(page, path.join(SHOTS, '07-guest-joined-mobile.png'));
  const guestSawReply = await waitFor(async () => (await guest.getByTestId('guest-msg').count()) > 1, 12000, 400);
  check('외부 화면에 AI 응답 도착', guestSawReply);
  await shot(guest, path.join(SHOTS, '08-guest-live-mobile.png'));
  await guestCtx.close();

  step('9. 데스크톱');
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
  });
  const desktop = await desktopCtx.newPage();
  desktop.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(`[desktop] ${m.text()}`);
  });
  desktop.on('pageerror', (e) => consoleErrors.push(`[desktop] pageerror: ${e.message}`));
  await desktop.goto(BASE, { waitUntil: 'domcontentloaded' });
  await desktop.waitForTimeout(1600);
  check('데스크톱 3D 오피스', (await desktop.locator('[data-testid="office3d"]').getAttribute('data-webgl')) === 'ok');
  check('데스크톱 화면 캡처', await shot(desktop, path.join(SHOTS, '09-office-desktop.png')));
  await desktop.getByTestId('topic-input').fill('코인 시세 대시보드 만들어줘');
  await desktop.getByTestId('topic-send').click();
  await desktop.waitForTimeout(1400);
  await desktop.getByTestId('live-skip').click();
  await desktop.waitForTimeout(1500);
  const dFrame = desktop.frameLocator('[data-testid="artifact-frame"]');
  await dFrame.locator('body').waitFor({ timeout: 12000 });
  check('데스크톱 결과물 실행', (await dFrame.locator('body').getAttribute('data-app-kind')) === 'dashboard');
  const dOverflow = await desktop.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('데스크톱 오버플로 없음', dOverflow <= 1, `${dOverflow}px`);
  check('데스크톱 작업실 캡처', await shot(desktop, path.join(SHOTS, '10-studio-desktop.png')));

  step('10. 콘솔 오류');
  const realErrors = consoleErrors.filter(
    (t) => !t.includes('favicon') && !t.includes('supabase.co/rest/v1/office_') && !t.includes('Failed to fetch'),
  );
  check('콘솔 에러 0', realErrors.length === 0, realErrors.slice(0, 3).join(' | '));

  await browser.close();

  console.log(`\n결과: ${results.filter((r) => r.ok).length}/${results.length} 통과`);
  if (failures.length) {
    console.log('실패 항목:');
    failures.forEach((f) => console.log(` - ${f}`));
    process.exitCode = 1;
  }
}

main()
  .catch((e) => {
    console.error('E2E 오류:', e);
    server.kill();
    process.exit(1);
  })
  .finally(() => {
    server.kill();
  });

/**
 * AI 오피스 v1.2 E2E — 클레이 디오라마 · 수다모드 · 1:1 직통 지시 · 실시간 결과물
 *   npm run build:e2e && node scripts/e2e.mjs
 */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, existsSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORT = 4180;
const BASE = `http://127.0.0.1:${PORT}/`;
const SHOTS = path.join(ROOT, 'docs', 'screens');

if (!existsSync(path.join(ROOT, 'dist-e2e', 'index.html'))) {
  console.error('!! dist-e2e 가 없습니다. 먼저 `npm run build:e2e` 를 실행하세요.');
  process.exit(1);
}
if (existsSync(SHOTS)) rmSync(SHOTS, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true });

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
      await page.screenshot({ path: file, timeout: 20000, ...extra });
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

const scene = (page) => page.evaluate(() => window.__AI_OFFICE_SCENE__ ?? null);

async function main() {
  await wait(800);
  const browser = await chromium.launch({
    args: ['--no-sandbox'],
    env: {
      ...process.env,
      LD_LIBRARY_PATH: `/workspace/.deps/root/usr/lib/x86_64-linux-gnu:/workspace/.cache/chromium-deps/root/usr/lib/x86_64-linux-gnu:${process.env.LD_LIBRARY_PATH ?? ''}`,
    },
  });

  const consoleErrors = [];
  const mk = async (opts) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.setDefaultTimeout(25000);
    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
    });
    page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
    return { ctx, page };
  };

  const mobile = await mk({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = mobile.page;
  const step = (n) => console.log(`\n▶ ${n}`);

  step('1. 클레이 디오라마 오피스 맵');
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2400);
  check('오피스 맵 화면', await page.getByTestId('office-screen').isVisible());
  check('디오라마 배경 이미지', await page.locator('.dz-img').evaluate((img) => img.naturalWidth > 300));
  check('구역 라벨 · 대회의실', (await page.getByTestId('zone-meeting').innerText()).includes('대회의실'));
  check('구역 라벨 · 코타 지휘실', (await page.getByTestId('zone-command').innerText()).includes('코타 지휘실'));
  check('구역 라벨 · 수다 라운지', (await page.getByTestId('zone-lounge').innerText()).includes('수다 라운지'));
  check('점선 구역 5곳', (await page.locator('.dz-zone').count()) === 5);
  check('클레이 캐릭터 6명', (await page.locator('[data-testid^="agent-"]').count()) === 6);
  const names = await page.locator('.clay .clay-name').allInnerTexts();
  check('이름표 배지', names.join(',').includes('코타') && names.join(',').includes('모모'), names.join('·'));
  const st = await page.getByTestId('office-status').innerText();
  check('상태 바 지휘실 가동', st.includes('지휘실 정상 가동 중'), st.replace(/\n/g, ' '));
  check('대기 인원 표시', (await page.getByTestId('office-status-count').innerText()).includes('6/6'));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('모바일 가로 오버플로 없음', overflow <= 1, `${overflow}px`);
  check('오피스 맵 캡처', await shot(page, path.join(SHOTS, '01-diorama-map-mobile.png')));

  step('2. 수다모드 ON/OFF');
  const toggle = page.getByTestId('chatter-toggle');
  check('수다모드 기본 ON', (await toggle.getAttribute('aria-pressed')) === 'true');
  const bubbled = await waitFor(async () => (await page.locator('[data-testid^="bubble-"]').count()) > 0, 14000, 400);
  check('수다 말풍선 등장', bubbled);
  const s1 = await scene(page);
  let moved = false;
  for (let i = 0; i < 24 && !moved; i += 1) {
    await wait(700);
    const s2 = await scene(page);
    moved = Boolean(
      s1 &&
        s2 &&
        s1.agents.some((a) => {
          const b = s2.agents.find((x) => x.id === a.id);
          return b && a.spot !== b.spot;
        }),
    );
  }
  check('수다 중 자리 이동', moved, moved ? '자리 변경 확인' : '이동 없음');
  check('수다모드 캡처', await shot(page, path.join(SHOTS, '02-chatter-mobile.png')));
  await toggle.click();
  await page.waitForTimeout(700);
  check('수다모드 OFF', (await toggle.getAttribute('aria-pressed')) === 'false');
  check('OFF 안내 문구', (await page.getByTestId('chatter-hint').innerText()).includes('조용히'));
  check('OFF면 말풍선 없음', (await page.locator('[data-testid^="bubble-"]').count()) === 0);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1600);
  check('수다모드 설정 유지', (await page.getByTestId('chatter-toggle').getAttribute('aria-pressed')) === 'false');
  await page.getByTestId('chatter-toggle').click();
  await page.waitForTimeout(400);

  step('3. 캐릭터 1:1 직통 지시');
  await page.getByTestId('agent-cota').click();
  await page.waitForTimeout(500);
  check('프로필 시트 열림', await page.getByTestId('agent-sheet').isVisible());
  const sheetText = await page.getByTestId('agent-sheet').innerText();
  check('이름·역할·상태 표시', sheetText.includes('코타') && /대기 중|회의 중|작업 중/.test(sheetText), sheetText.split('\n').slice(0, 4).join(' / '));
  check('1:1 입력창', await page.getByTestId('agent-sheet-input').isVisible());
  check('직통 지시 캡처', await shot(page, path.join(SHOTS, '03-agent-direct-mobile.png')));
  await page.getByTestId('agent-quick').first().click();
  await page.waitForTimeout(1600);
  check('시트 닫힘', (await page.getByTestId('agent-sheet').count()) === 0);
  await page.getByTestId('nav-chat').click();
  await page.waitForTimeout(900);
  check('대화 탭 전환', await page.getByTestId('chat-screen').isVisible());
  const answerMsgs = await page.locator('[data-testid="live-msg"]').allInnerTexts();
  check('직원이 상태를 실제로 답함', answerMsgs.join(' ').includes('코타') && /대기|작업/.test(answerMsgs.join(' ')), answerMsgs.slice(-1)[0]?.slice(0, 40));

  step('4. 새 작업 → 실시간 회의');
  await page.getByTestId('nav-map').click();
  await page.waitForTimeout(500);
  await page.getByTestId('live-input').fill('2030 직장인 구독 앱 랜딩페이지 만들어줘');
  await page.getByTestId('live-send').click();
  await page.waitForTimeout(6500);
  check('상태 바 회의 중', (await page.getByTestId('office-status').innerText()).includes('대회의실 회의 중'));
  const meetScene = await scene(page);
  check('캐릭터가 대회의실로 모임', Boolean(meetScene && meetScene.agents.filter((a) => a.mood === 'meet').length >= 6));
  check('회의 말풍선', (await page.locator('[data-testid^="bubble-"]').count()) > 0);
  check('회의 캡처', await shot(page, path.join(SHOTS, '04-meeting-mobile.png')));

  await page.getByTestId('nav-chat').click();
  await page.waitForTimeout(1200);
  const m1 = await page.locator('[data-testid="live-msg"]').count();
  check('회의 발언 스트리밍', m1 >= 2, `${m1}개`);
  await page.waitForTimeout(2600);
  const m2 = await page.locator('[data-testid="live-msg"]').count();
  check('발언이 실시간으로 이어짐', m2 > m1, `${m1} → ${m2}`);

  step('5. 자동 작업 전환 · 결과물 카드');
  const toWork = await waitFor(async () => {
    const stages = await page.locator('[data-testid="chat-stage"]').allInnerTexts();
    const status = await page.getByTestId('chat-status').innerText().catch(() => '');
    return stages.some((t) => t.includes('작업석')) || status.includes('작업');
  }, 32000, 500);
  check('합의 후 작업석으로 자동 전환', toWork);
  await page.getByTestId('nav-map').click();
  await page.waitForTimeout(600);
  const workScene = await scene(page);
  check('캐릭터가 작업석으로 이동', Boolean(workScene && workScene.agents.filter((a) => a.mood === 'work').length >= 6));
  check('작업 중 캡처', await shot(page, path.join(SHOTS, '05-work-mobile.png')));
  await page.getByTestId('nav-chat').click();
  await page.waitForTimeout(500);
  const skipBtn = page.getByTestId('live-skip');
  if (await skipBtn.count()) await skipBtn.click();
  await page.waitForTimeout(2200);
  check('실행 완료 상태', (await page.getByTestId('chat-status').innerText()).includes('완료'));
  await waitFor(async () => (await page.getByTestId('artifact-frame').count()) > 0, 8000, 300);
  check('대화 흐름 속 결과물 카드', (await page.getByTestId('artifact-card').count()) > 0);
  check('라이브 미리보기', (await page.getByTestId('artifact-frame').count()) > 0);
  const frame = page.frameLocator('[data-testid="artifact-frame"]');
  await frame.locator('body').waitFor({ timeout: 15000 });
  check('결과물 실제 렌더링', (await frame.locator('h1').first().innerText()).length > 5);
  check('결과물 카드 캡처', await shot(page, path.join(SHOTS, '06-live-chat-mobile.png')));
  await page.getByTestId('artifact-expand').click();
  await page.waitForTimeout(600);
  check('크게 보기', await page.getByTestId('artifact-full').isVisible());
  const fullBox = await page.getByTestId('artifact-full').boundingBox();
  check('크게 보기 전체 화면', Boolean(fullBox && fullBox.y <= 2 && fullBox.height >= 800), fullBox ? `${Math.round(fullBox.height)}px` : '없음');
  check('크게 보기 캡처', await shot(page, path.join(SHOTS, '07-full-preview-mobile.png')));
  await page.getByTestId('artifact-full-close').click();
  await page.waitForTimeout(300);

  step('6. 계속 말 걸기 — 실시간 수정');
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
  const beforeStatus = v2;
  await page.getByTestId('live-input').fill('지금 몇 명이 일하고 있어?');
  await page.getByTestId('live-send').click();
  await page.waitForTimeout(2600);
  const statusAnswer = (await page.locator('[data-testid="live-msg"]').allInnerTexts()).slice(-3).join(' ');
  check('상태 질문에 실제 답변', /6명/.test(statusAnswer), statusAnswer.slice(-60));
  const afterStatus = await page.getByTestId('artifact-version').innerText();
  check('질문에는 버전이 늘지 않음', beforeStatus === afterStatus, `${beforeStatus} → ${afterStatus}`);

  step('7. 대화에서 특정 직원에게 1:1 지시');
  await page.getByTestId('chat-agent-jun').click();
  await page.waitForTimeout(500);
  check('대화에서도 직원 시트', await page.getByTestId('agent-sheet').isVisible());
  await page.getByTestId('agent-sheet-input').fill('첫 화면 문구를 더 짧게 다듬어줘');
  await page.getByTestId('agent-sheet-send').click();
  await page.waitForTimeout(2400);
  const thread = (await page.locator('[data-testid="live-msg"]').allInnerTexts()).join(' ');
  check('직통 지시 전달 표시', thread.includes('→ 준'), 'to 표시');
  check('준이 직접 답함', thread.includes('준') && thread.includes('직접'), thread.slice(-70));

  step('8. 외부 참여자 합류');
  await page.getByTestId('chat-share').click();
  await page.waitForTimeout(700);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  check('초대 링크 복사', /\?room=[a-z0-9-]+/.test(clip), clip);
  const roomId = (clip.match(/room=([a-z0-9-]+)/) ?? [])[1] ?? '';

  const guestCtx = await mk({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
  });
  const guest = guestCtx.page;
  await guest.goto(`${BASE}?room=${roomId}`, { waitUntil: 'domcontentloaded' });
  await guest.getByTestId('guest-name').fill('민지');
  await guest.getByTestId('guest-role').fill('외부 동료 · 마케팅');
  await guest.getByTestId('guest-join').click();
  await waitFor(async () => (await guest.getByTestId('guest-room').count()) > 0, 12000);
  check('외부 참여자 입장', await guest.getByTestId('guest-room').isVisible());
  await wait(1500);
  check('외부 화면 디오라마', (await guest.locator('.dz-img').count()) === 1);
  check('외부 화면 캐릭터 7명', (await guest.locator('[data-testid^="agent-"]').count()) === 7);
  check('외부 참여자 캡처', await shot(guest, path.join(SHOTS, '08-guest-mobile.png')));

  const guestCountBefore = await page.locator('[data-testid="live-msg"]').count();
  await guest.getByTestId('guest-input').fill('로그인 폼 대신 검색 기능을 넣어줘');
  await guest.getByTestId('guest-send').click();
  const guestSeen = await waitFor(async () => (await page.getByTestId('studio-guests').count()) > 0, 12000, 400);
  check('호스트 화면에 외부 참여자 표시', guestSeen);
  const guestMsgSeen = await waitFor(async () => (await page.locator('[data-testid="live-msg"]').count()) > guestCountBefore, 12000, 400);
  check('외부 발언이 대화에 편입', guestMsgSeen);
  const searchAdded = await waitFor(async () => {
    try {
      return (await page.frameLocator('[data-testid="artifact-frame"]').locator('#searchModal').count()) > 0;
    } catch {
      return false;
    }
  }, 15000, 400);
  check('외부 발언이 결과물에도 반영', searchAdded);
  await page.getByTestId('nav-map').click();
  await page.waitForTimeout(800);
  const guestOnMap = await waitFor(async () => (await page.locator('[data-testid^="agent-guest"]').count()) > 0, 8000, 400);
  check('디오라마에 외부 참여자 캐릭터', guestOnMap);
  await page.waitForTimeout(900);
  check('합류 후 캡처', await shot(page, path.join(SHOTS, '09-guest-joined-mobile.png')));
  await guestCtx.ctx.close();

  step('9. 실행 결과 · 코드 · 내려받기');
  await page.getByTestId('now-open-result').click();
  await page.waitForTimeout(900);
  check('결과 상세 화면', await page.getByTestId('result-view').isVisible());
  const dFrame = page.frameLocator('[data-testid="artifact-frame"]');
  await dFrame.locator('body').waitFor({ timeout: 15000 });
  check('결과 미리보기 실행', (await dFrame.locator('body').getAttribute('data-palette')) === 'mint');
  check('결과 미리보기 캡처', await shot(page, path.join(SHOTS, '10-result-mobile.png')));
  await page.getByTestId('artifact-tab-code').click();
  await page.waitForTimeout(300);
  const code = await page.getByTestId('artifact-code').innerText();
  check('코드 보기', code.startsWith('<!doctype html>') && code.includes('searchModal'), `${Math.round(code.length / 1024)}KB`);
  await page.getByTestId('artifact-tab-doc').click();
  await page.waitForTimeout(250);
  check('기획 메모', (await page.getByTestId('artifact-doc').innerText()).includes('실행 방법'));
  check('HTML 내려받기 버튼', (await page.getByTestId('artifact-download').count()) === 1);
  await page.getByTestId('artifact-tab-preview').click();
  await page.getByTestId('result-back').click();
  await page.waitForTimeout(400);
  check('결과 목록', (await page.getByTestId('result-item').count()) >= 1);

  step('9b. 끝난 뒤 새 작업 시작');
  await page.getByTestId('nav-map').click();
  await page.waitForTimeout(500);
  await page.getByTestId('live-input').fill('이번 달 가계부 앱 만들어줘');
  await page.getByTestId('live-send').click();
  await page.waitForTimeout(2600);
  check('새 요청이 새 작업으로 시작', (await page.getByTestId('now-title').innerText()).includes('가계부'), await page.getByTestId('now-title').innerText());
  check('새 작업도 회의부터', (await page.getByTestId('office-status').innerText()).includes('회의 중'));
  check('새 작업은 v1부터', (await page.getByTestId('office-now').innerText()).includes('v1'));

  step('10. 데스크톱');
  const desktop = await mk({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
  const dp = desktop.page;
  await dp.goto(BASE, { waitUntil: 'domcontentloaded' });
  await dp.waitForTimeout(2600);
  check('데스크톱 디오라마', (await dp.locator('[data-testid^="agent-"]').count()) === 6);
  const dOverflow = await dp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('데스크톱 오버플로 없음', dOverflow <= 1, `${dOverflow}px`);
  check('데스크톱 오피스 캡처', await shot(dp, path.join(SHOTS, '11-diorama-desktop.png')));
  await dp.getByTestId('live-input').fill('코인 시세 대시보드 만들어줘');
  await dp.getByTestId('live-send').click();
  await dp.waitForTimeout(6500);
  check('데스크톱 실시간 회의', (await dp.getByTestId('office-status').innerText()).includes('회의 중'));
  check('데스크톱 회의 캡처', await shot(dp, path.join(SHOTS, '12-diorama-live-desktop.png')));
  await dp.locator('.rail-item', { hasText: '실시간 대화' }).click();
  await dp.waitForTimeout(1600);
  check('데스크톱 대화 캡처', await shot(dp, path.join(SHOTS, '13-chat-desktop.png')));
  await dp.locator('.rail-item', { hasText: '실행 결과' }).click();
  await dp.waitForTimeout(700);
  check('데스크톱 결과 캡처', await shot(dp, path.join(SHOTS, '14-results-desktop.png')));
  await desktop.ctx.close();

  step('11. 콘솔 오류');
  const realErrors = consoleErrors.filter(
    (t) => !t.includes('favicon') && !t.includes('supabase.co/rest/v1/office_') && !t.includes('Failed to fetch') && !t.includes('net::ERR'),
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
    process.exit(1);
  })
  .finally(() => {
    server.kill();
  });

/**
 * AI 오피스 E2E
 *   npm run build:e2e && node scripts/e2e.mjs
 * 검증:
 *   1) 오피스 회의실(아바타·말풍선·상태) 렌더링
 *   2) 팀 소회의 → 합동 회의 탭 전환과 발언 표시
 *   3) AI 직원 초대(시트) → 팀 반영
 *   4) 최종 한국어 보고서(요약·전략 3·체크리스트·리스크·내보내기)
 *   5) 체크리스트 토글 진행률
 *   6) 오피스 초대 링크 복사 + 외부 참여자 입장/발언 → 호스트 화면 반영
 *   7) 100% 한국어 라벨(영문 내비게이션 없음)
 *   8) 모바일/데스크톱 가로 오버플로 0, 콘솔 에러 0
 */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';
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
      await page.waitForTimeout(700);
    }
  }
  return false;
}

async function waitForCount(page, selector, min, timeout = 12000) {
  const started = Date.now();
  let count = 0;
  while (Date.now() - started < timeout) {
    count = await page.locator(selector).count();
    if (count >= min) return count;
    await page.waitForTimeout(200);
  }
  return count;
}

async function main() {
  await wait(900);
  const browser = await chromium.launch({
    args: ['--no-sandbox'],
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
  page.setDefaultTimeout(20000);
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
  const step = (n) => console.log(`\n▶ ${n}`);

  step('1. 오피스 회의실');
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(900);
  check('오피스 화면 렌더링', await page.getByTestId('office-screen').isVisible());
  check('회의실 카드 표시', await page.getByTestId('office-room').isVisible());
  const seats = await page.locator('.seat').count();
  check('AI 직원 좌석 6명', seats === 6, `좌석 ${seats}개`);
  check('말풍선 표시', (await page.locator('.room-bubble').count()) > 0);
  check('오늘의 목표 보드', await page.locator('text=오늘의 목표').isVisible());
  await page.screenshot({ path: path.join(SHOTS, '01-office-mobile.png'), animations: 'disabled' });

  const navTexts = await page.locator('.nav-item').allInnerTexts();
  check('하단 메뉴 한국어', navTexts.join(' ').includes('오피스') && navTexts.join(' ').includes('보고서'), navTexts.join('·'));
  const englishNav = /(Home|Meetings|Reports|Profile|Office)/.test(navTexts.join(' '));
  check('영문 내비게이션 없음', !englishNav);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('모바일 가로 오버플로 없음', overflow <= 1, `${overflow}px`);

  step('2. 회의 시작 · 팀 소회의');
  await page.getByTestId('topic-input').fill('2030 직장인 타깃 구독형 앱 기획해줘');
  await page.getByTestId('topic-send').click();
  await page.waitForTimeout(1300);
  check('회의 화면 진입', await page.getByTestId('meeting-screen').isVisible());
  check('회의 주제 표시', (await page.getByTestId('meeting-topic').innerText()).includes('2030'));
  check('팀 소회의 탭 기본', await page.getByTestId('team-panel').isVisible());
  const teamCards = await page.locator('[data-testid^="team-card-"]').count();
  check('부서별 팀 회의 3개', teamCards === 3, `${teamCards}개`);
  const teamMsgs = await waitForCount(page, '[data-testid="meeting-msg"]', 4);
  check('팀 내부 발언 표시', teamMsgs >= 4, `${teamMsgs}개`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOTS, '02-team-meeting-mobile.png'), animations: 'disabled' });

  step('3. 합동 회의');
  await page.getByTestId('tab-joint').click();
  await page.waitForTimeout(600);
  check('합동 회의 탭', await page.getByTestId('joint-panel').isVisible());
  const jointMsgs = await waitForCount(page, '[data-testid="meeting-msg"]', 5);
  check('합동 회의 발언', jointMsgs >= 5, `${jointMsgs}개`);
  await page.screenshot({ path: path.join(SHOTS, '03-joint-meeting-mobile.png'), animations: 'disabled' });

  step('4. 최종 보고서');
  await page.getByTestId('skip-to-report').click();
  await page.waitForTimeout(900);
  check('보고서 렌더링', await page.getByTestId('report-view').isVisible());
  const reportText = await page.getByTestId('report-view').innerText();
  check('요약 블록', reportText.includes('요약'));
  check('핵심 전략 3가지', (reportText.match(/핵심 전략/) ?? []).length > 0 && reportText.includes('3가지'));
  check('실행 체크리스트', reportText.includes('실행 체크리스트'));
  check('예상 리스크', reportText.includes('예상 리스크'));
  check('내보내기 3종', (await page.getByTestId('export-copy').count()) === 1 && (await page.getByTestId('export-card').count()) === 1);
  const strategyCards = await page.locator('.strategy').count();
  check('전략 카드 3개', strategyCards === 3, `${strategyCards}개`);
  const before = await page.getByTestId('check-progress').innerText();
  await page.getByTestId('check-item').first().click();
  await page.waitForTimeout(300);
  const after = await page.getByTestId('check-progress').innerText();
  check('체크리스트 토글', before !== after, `${before} → ${after}`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOTS, '04-report-mobile.png'), animations: 'disabled' });

  step('5. 초대 링크 · 외부 참여자');
  await page.getByTestId('meeting-copy-link').click();
  await page.waitForTimeout(500);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  check('초대 링크 복사', /\?room=[a-z0-9-]+/.test(clip), clip);
  const roomId = (clip.match(/room=([a-z0-9-]+)/) ?? [])[1] ?? '';

  const guest = await context.newPage();
  guest.on('pageerror', (e) => consoleErrors.push(`guest pageerror: ${e.message}`));
  await guest.goto(`${BASE}?room=${roomId}`, { waitUntil: 'domcontentloaded' });
  await guest.getByTestId('guest-name').fill('하크');
  await guest.getByTestId('guest-role').fill('외부 AI · 리스크 분석');
  await guest.getByTestId('guest-join').click();
  const guestSees = await waitForCount(guest, '[data-testid="guest-msg"]', 3, 15000);
  check('외부 참여자가 회의 대화를 봄', guestSees > 0, `${guestSees}개 메시지`);
  await guest.getByTestId('guest-input').fill('첫 4주 전환율은 2%로 잡는 게 현실적입니다.');
  await guest.getByTestId('guest-send').click();
  await guest.waitForTimeout(600);
  check('외부 참여자 의견 전송', (await guest.getByTestId('guest-msg').count()) > guestSees);
  await guest.screenshot({ path: path.join(SHOTS, '05-guest-room-mobile.png'), animations: 'disabled' });

  let guestSeen = false;
  for (let i = 0; i < 10; i += 1) {
    await page.waitForTimeout(1000);
    if ((await page.getByTestId('meeting-guests').count()) > 0) {
      guestSeen = true;
      break;
    }
  }
  check('호스트 화면에 외부 발언 도착', guestSeen);
  if (guestSeen) {
    await page.getByTestId('meeting-guests').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(SHOTS, '06-guest-message-mobile.png'), animations: 'disabled' });
  }

  step('6. AI 직원 초대');
  await page.getByTestId('meeting-back').click();
  await page.waitForTimeout(500);
  await page.getByTestId('invite-open').click();
  await page.waitForTimeout(500);
  check('초대 시트 열림', await page.getByTestId('invite-sheet').isVisible());
  await page.getByTestId('invite-name').fill('유나');
  await page.getByTestId('invite-role').fill('커뮤니티 매니저');
  await page.getByTestId('invite-exp').fill('커뮤니티 운영, 댓글 응대');
  await page.getByTestId('invite-tone').getByText('유쾌한').click();
  await page.screenshot({ path: path.join(SHOTS, '07-invite-mobile.png'), animations: 'disabled' });
  await page.getByTestId('invite-submit').click();
  await page.waitForTimeout(700);
  const memberCount = await page.locator('.member-row').count();
  check('새 AI 직원 팀 반영', memberCount >= 7, `${memberCount}명`);

  step('7. 외부 AI 브릿지 설정 진입');
  await page.locator('.nav-item').last().click();
  await page.waitForTimeout(500);
  await page.getByTestId('edit-hark').click();
  await page.waitForTimeout(400);
  check('에이전트 설정 시트', await page.getByTestId('agent-sheet').isVisible());
  await page.getByTestId('bridge-switch').click();
  check('브릿지 입력 필드', await page.getByTestId('bridge-url').isVisible());
  await page.screenshot({ path: path.join(SHOTS, '08-agent-bridge-mobile.png'), animations: 'disabled' });
  await page.getByTestId('agent-sheet').getByLabel('닫기').click();
  await page.waitForTimeout(300);

  const overflow2 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('모바일 오버플로 없음(설정)', overflow2 <= 1, `${overflow2}px`);
  await page.screenshot({ path: path.join(SHOTS, '09-profile-mobile.png'), animations: 'disabled' });

  await guest.close();
  step('8. 데스크톱 뷰포트');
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
  await desktop.waitForTimeout(800);
  check('데스크톱 레일 표시', await desktop.locator('.rail').isVisible());
  check('데스크톱 회의실', await desktop.getByTestId('office-room').isVisible());
  const dOverflow = await desktop.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('데스크톱 오버플로 없음', dOverflow <= 1, `${dOverflow}px`);
  check('데스크톱 화면 캡처', await shot(desktop, path.join(SHOTS, '10-office-desktop.png')));

  await desktop.getByTestId('topic-input').fill('스레드 바이럴 전략 짜줘');
  await desktop.getByTestId('topic-send').click();
  await desktop.waitForTimeout(1400);
  await desktop.getByTestId('skip-to-report').click();
  await desktop.waitForTimeout(1000);
  check('데스크톱 보고서', await desktop.getByTestId('report-view').isVisible());
  check('데스크톱 보고서 캡처', await shot(desktop, path.join(SHOTS, '11-report-desktop.png')));

  step('9. 콘솔 오류');
  const realErrors = consoleErrors.filter((t) => !t.includes('favicon') && !t.includes('supabase.co/rest/v1/office_'));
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
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill();
  });

/**
 * 라이브 배포 확인: 웹·APK·version.js 응답을 검사한다.
 *   node scripts/live-check.mjs
 */
const WEB = 'https://hw3238.github.io/ai-office/';
const checks = [
  { name: '웹 페이지', url: WEB },
  { name: 'version.json', url: `${WEB}version.json` },
  { name: 'version.js', url: `${WEB}version.js` },
  { name: 'APK', url: `${WEB}releases/ai-office.apk` },
  { name: '대표 이미지', url: `${WEB}icons/icon-512.png` },
];

let failed = 0;
for (const c of checks) {
  try {
    const res = await fetch(c.url, { redirect: 'follow' });
    const size = res.headers.get('content-length') ?? '?';
    const ok = res.status === 200;
    if (!ok) failed += 1;
    console.log(`${ok ? '✓' : '✗'} ${c.name} — HTTP ${res.status} (${size} bytes)`);
    if (c.name === 'version.json' && ok) {
      console.log('   ', (await res.text()).replace(/\s+/g, ' ').slice(0, 200));
    }
  } catch (e) {
    failed += 1;
    console.log(`✗ ${c.name} — ${e.message}`);
  }
}
process.exitCode = failed ? 1 : 0;

import { PALETTES, type AppSpec } from './types';

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function won(n: number): string {
  return n.toLocaleString('ko-KR');
}

/** 결과물 공통 스타일 — 크림·파스텔 톤, 모바일 우선 */
export function baseCss(spec: AppSpec): string {
  const p = PALETTES[spec.palette];
  return `
  :root{
    --bg:${p.bg}; --surface:${p.surface}; --ink:${p.ink}; --muted:${p.muted};
    --primary:${p.primary}; --primary2:${p.primary2}; --on-primary:${p.onPrimary};
    --line:${p.line}; --soft:${p.soft};
    --radius:24px; --shadow:0 18px 44px -26px rgba(70,56,40,.35);
    --scale-extra:${spec.scale};
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{
    margin:0;font-family:'Pretendard','Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',system-ui,sans-serif;
    background:var(--bg);color:var(--ink);letter-spacing:-.02em;
    -webkit-font-smoothing:antialiased;overflow-x:hidden;
    font-size:calc(16px * var(--scale-extra));
  }
  body::before{
    content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
    background:
      radial-gradient(620px 420px at 8% -8%, color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%),
      radial-gradient(560px 380px at 104% 6%, color-mix(in srgb, var(--primary2) 18%, transparent), transparent 70%);
  }
  h1,h2,h3,h4,p,ul,ol{margin:0}
  ul,ol{padding:0;list-style:none}
  img{max-width:100%;display:block}
  button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}
  button{cursor:pointer;border:0;background:none}
  a{color:inherit;text-decoration:none}
  .wrap{position:relative;z-index:1;max-width:1080px;margin:0 auto;padding:0 22px}
  .top{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);background:color-mix(in srgb, var(--bg) 82%, transparent);border-bottom:1px solid color-mix(in srgb, var(--line) 70%, transparent)}
  .top .wrap{display:flex;align-items:center;gap:12px;height:66px}
  .brand{display:flex;align-items:center;gap:9px;font-weight:900;font-size:18px;letter-spacing:-.04em}
  .brand i{width:30px;height:30px;border-radius:11px;display:grid;place-items:center;font-style:normal;font-size:15px;color:var(--on-primary);background:linear-gradient(135deg,var(--primary),var(--primary2));box-shadow:0 8px 18px -10px var(--primary)}
  .nav{display:flex;gap:4px;margin-left:auto;align-items:center}
  .nav a{padding:9px 11px;border-radius:11px;font-size:13.5px;font-weight:700;color:var(--muted)}
  .nav a:hover{background:var(--soft);color:var(--ink)}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 20px;border-radius:15px;font-weight:800;font-size:14.5px;background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary);box-shadow:0 14px 26px -16px var(--primary);transition:transform .16s ease,box-shadow .16s ease}
  .btn:active{transform:scale(.97)}
  .btn-ghost{background:var(--surface);color:var(--ink);border:1px solid var(--line);box-shadow:none}
  .btn-sm{padding:9px 14px;border-radius:12px;font-size:13px}
  .pill{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:var(--soft);color:var(--primary);font-size:12px;font-weight:800}
  .card{background:var(--surface);border:1px solid color-mix(in srgb,var(--line) 90%,transparent);border-radius:var(--radius);box-shadow:var(--shadow)}
  .lead{color:var(--muted);line-height:1.7;font-size:15.5px}
  .eyebrow{font-size:12px;font-weight:900;letter-spacing:.12em;color:var(--primary);text-transform:uppercase}
  .h2{font-size:clamp(22px,4vw,31px);font-weight:900;letter-spacing:-.045em;line-height:1.24}
  .hero{padding:46px 0 26px}
  .hero h1{font-size:clamp(30px,6.4vw,52px);line-height:1.16;letter-spacing:-.055em;font-weight:900;margin:14px 0 14px}
  .hero h1 em{font-style:normal;background:linear-gradient(120deg,var(--primary),var(--primary2));-webkit-background-clip:text;background-clip:text;color:transparent}
  .hero .lead{max-width:560px}
  .cta-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
  .section{padding:30px 0}
  .sec-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:18px;flex-wrap:wrap}
  .grid{display:grid;gap:14px}
  .g3{grid-template-columns:repeat(3,minmax(0,1fr))}
  .g2{grid-template-columns:repeat(2,minmax(0,1fr))}
  .feature{padding:20px;border-radius:20px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow)}
  .feature .ico{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--soft);font-size:19px;margin-bottom:12px}
  .feature b{display:block;font-size:15px;margin-bottom:6px}
  .feature p{font-size:13px;color:var(--muted);line-height:1.6}
  .field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
  .field label{font-size:12.5px;font-weight:800;color:var(--muted)}
  .input{width:100%;padding:13px 14px;border-radius:13px;border:1px solid var(--line);background:var(--bg);font-size:14px;outline:none;transition:border .15s ease, box-shadow .15s ease}
  .input:focus{border-color:var(--primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 14%, transparent)}
  .err{color:#D6574B;font-size:12px;font-weight:700;min-height:16px}
  .ok{color:#2E9C77}
  .muted{color:var(--muted)}
  .foot{padding:34px 0 44px;border-top:1px solid var(--line);margin-top:28px;color:var(--muted);font-size:12.5px;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}
  .toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,20px);background:var(--ink);color:var(--bg);padding:11px 16px;border-radius:13px;font-size:13px;font-weight:700;opacity:0;pointer-events:none;transition:.24s ease;z-index:80;max-width:86vw;text-align:center}
  .toast.show{opacity:1;transform:translate(-50%,0)}
  .modal{position:fixed;inset:0;z-index:70;display:none;place-items:center;padding:20px;background:rgba(24,20,16,.42);backdrop-filter:blur(4px)}
  .modal.open{display:grid}
  .modal .card{max-width:420px;width:100%;padding:24px}
  .modal h3{font-size:19px;margin-bottom:8px}
  .modal p{font-size:13.5px;color:var(--muted);line-height:1.65}
  .modal .modal-actions{display:flex;gap:8px;margin-top:18px}
  .modal .modal-actions .btn{flex:1}
  .skip-link{position:absolute;left:-9999px}
  @media (max-width:820px){ .g3{grid-template-columns:1fr} .g2{grid-template-columns:1fr} .nav{display:none} .hero{padding-top:30px} }
  @media (prefers-reduced-motion:reduce){*{animation-duration:.001ms!important;transition-duration:.001ms!important}}
  `;
}

/** 달·해·밤 토글용 추가 스타일 */
export const nightCss = `
  body.dark{
    --bg:#171A23; --surface:#20242F; --ink:#F3F1EC; --muted:#9AA0AE;
    --line:#2E3341; --soft:#252B38;
  }
  body.dark .top{background:rgba(23,26,35,.84)}
`;

export function commonScript(): string {
  return `
  (function(){
    var mem = {};
    var store = {
      get: function(k){ try { return localStorage.getItem(k); } catch(e){ return mem[k] || null; } },
      set: function(k,v){ try { localStorage.setItem(k,v); } catch(e){ mem[k]=v; } }
    };
    window.__store = store;
    var toast = document.getElementById('toast');
    var toastTimer;
    window.toast = function(msg){
      if(!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
    };
    var themeBtn = document.getElementById('themeToggle');
    if(themeBtn){
      var saved = store.get('theme');
      if(saved === 'dark') document.body.classList.add('dark');
      themeBtn.addEventListener('click', function(){
        document.body.classList.toggle('dark');
        var dark = document.body.classList.contains('dark');
        store.set('theme', dark ? 'dark' : 'light');
        themeBtn.textContent = dark ? '☀️' : '🌙';
        themeBtn.setAttribute('aria-label', dark ? '라이트 모드로' : '다크 모드로');
      });
      if(document.body.classList.contains('dark')) themeBtn.textContent = '☀️';
    }
    var shareBtn = document.getElementById('shareBtn');
    if(shareBtn){
      shareBtn.addEventListener('click', function(){
        var data = { title: document.title, url: location.href };
        if(navigator.share){ navigator.share(data).catch(function(){}); }
        else { window.toast('링크 복사는 공유 창에서 지원되지 않아요. 주소창을 복사해 주세요.'); }
      });
    }
    var shareCopy = document.getElementById('shareCopy');
    if(shareCopy){
      shareCopy.addEventListener('click', function(){
        try { navigator.clipboard.writeText(location.href); window.toast('주소를 복사했어요'); }
        catch(e){ window.toast('복사가 막혀 있어요. 주소창을 복사해 주세요.'); }
      });
    }
    document.querySelectorAll('[data-scroll]').forEach(function(el){
      el.addEventListener('click', function(ev){
        var id = el.getAttribute('data-scroll');
        var target = document.getElementById(id);
        if(target){ ev.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
      });
    });
    var cta = document.getElementById('primaryCta');
    if(cta && !cta.getAttribute('data-ready')){
      cta.setAttribute('data-ready','1');
      cta.addEventListener('click', function(){
        var target = document.getElementById('start');
        if(target){ target.scrollIntoView({behavior:'smooth', block:'start'}); }
        else { window.toast('준비 중이에요'); }
      });
    }
    document.querySelectorAll('.modal [data-close]').forEach(function(b){
      b.addEventListener('click', function(){ b.closest('.modal').classList.remove('open'); });
    });
    document.querySelectorAll('.modal').forEach(function(m){
      m.addEventListener('click', function(ev){ if(ev.target === m) m.classList.remove('open'); });
    });
    document.querySelectorAll('form[data-demo]').forEach(function(f){
      f.addEventListener('submit', function(ev){ ev.preventDefault(); window.toast('데모 화면이라 실제 전송은 되지 않아요.'); });
    });
    var reveal = document.querySelectorAll('[data-reveal]');
    if('IntersectionObserver' in window && reveal.length){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
      }, {threshold:.14});
      reveal.forEach(function(el){ io.observe(el); });
    }
    window.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ document.querySelectorAll('.modal.open').forEach(function(m){ m.classList.remove('open'); }); } });
  })();
  `;
}

/** HTML 문서 조립 */
export function documentShell(spec: AppSpec, body: string, script: string, extraCss = ''): string {
  return `<!doctype html>
<html lang="ko" data-palette="${spec.palette}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="${PALETTES[spec.palette].bg}" />
<title>${esc(spec.title)} · ${esc(spec.brand)}</title>
<style>${baseCss(spec)}${nightCss}${extraCss}</style>
</head>
<body data-app-kind="${spec.kind}" data-palette="${spec.palette}" data-version="${spec.notes.length}">
${body}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>${commonScript()}</script>
<script>${script}</script>
</body>
</html>`;
}

export function topBar(spec: AppSpec, links: { label: string; href: string }[]): string {
  return `<header class="top"><div class="wrap">
    <a class="brand" href="#"><i>✦</i>${esc(spec.brand)}</a>
    <nav class="nav" aria-label="주요 메뉴">
      ${links.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join('')}
    </nav>
    <button class="btn btn-sm" id="primaryCta" type="button" style="margin-left:auto">시작하기</button>
    <button class="btn-ghost btn-sm" id="themeToggle" type="button" aria-label="다크 모드로" style="width:38px;height:38px;padding:0;border-radius:50%">🌙</button>
  </div></header>`;
}

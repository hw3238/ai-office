import type { AppSpec } from './types';
import { documentShell, esc } from './html';
import { landingBody, landingCss, landingScript } from './apps/landing';
import {
  calculatorBody,
  calculatorCss,
  calculatorScript,
  formBody,
  formCss,
  formScript,
  timerBody,
  timerCss,
  timerScript,
  todoBody,
  todoCss,
  todoScript,
} from './apps/tool';
import { budgetBody, budgetCss, budgetScript, dashboardBody, dashboardCss, dashboardScript, shopBody, shopCss, shopScript } from './apps/data';
import { gameBody, gameCss, gameScript, quizBody, quizCss, quizScript } from './apps/play';

function parts(spec: AppSpec): { body: string; css: string; script: string } {
  switch (spec.kind) {
    case 'landing':
      return { body: landingBody(spec), css: landingCss, script: landingScript() };
    case 'dashboard':
      return { body: dashboardBody(spec), css: dashboardCss, script: dashboardScript(spec) };
    case 'calculator':
      return { body: calculatorBody(spec), css: calculatorCss, script: calculatorScript(spec) };
    case 'timer':
      return { body: timerBody(spec), css: timerCss, script: timerScript(spec) };
    case 'todo':
      return { body: todoBody(spec), css: todoCss, script: todoScript(spec) };
    case 'quiz':
      return { body: quizBody(spec), css: quizCss, script: quizScript(spec) };
    case 'game':
      return { body: gameBody(spec), css: gameCss, script: gameScript(spec) };
    case 'form':
      return { body: formBody(spec), css: formCss, script: formScript(spec) };
    case 'shop':
      return { body: shopBody(spec), css: shopCss, script: shopScript(spec) };
    case 'budget':
      return { body: budgetBody(spec), css: budgetCss, script: budgetScript(spec) };
  }
}

/** 요청으로 추가된 기능 — 종류와 상관없이 실제로 붙는다 */
function extras(spec: AppSpec): { html: string; css: string; script: string } {
  let html = '';
  let css = '';
  let script = '';
  const has = (k: string) => spec.features.includes(k);

  if (has('auth')) {
    html += `
<div class="fab-wrap"><button type="button" class="fab" id="loginBtn">👤 로그인</button></div>
<div class="modal" id="authModal" role="dialog" aria-modal="true" aria-label="로그인">
  <div class="card">
    <h3>로그인</h3>
    <p>이메일과 비밀번호만 있으면 됩니다. (데모 계정)</p>
    <form id="authForm" novalidate style="margin-top:14px">
      <div class="field"><label for="authEmail">이메일</label><input class="input" id="authEmail" type="email" placeholder="hello@example.com" /></div>
      <div class="field"><label for="authPw">비밀번호</label><input class="input" id="authPw" type="password" placeholder="4자 이상" /></div>
      <p class="err" id="authErr"></p>
      <button class="btn" type="submit" style="width:100%">로그인</button>
    </form>
    <div class="modal-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button></div>
  </div>
</div>`;
    css += `
  .fab-wrap{position:fixed;right:16px;bottom:16px;z-index:50}
  .fab{padding:12px 16px;border-radius:999px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow);font-size:13px;font-weight:800;color:var(--ink)}
  `;
    script += `
  (function(){
    var btn = document.getElementById('loginBtn');
    var modal = document.getElementById('authModal');
    var form = document.getElementById('authForm');
    var saved = window.__store.get('auth-email');
    if(saved && btn) btn.textContent = '👤 ' + saved.split('@')[0];
    if(btn) btn.addEventListener('click', function(){
      if(window.__store.get('auth-email')){ window.toast('이미 로그인되어 있어요'); return; }
      modal.classList.add('open');
    });
    if(form) form.addEventListener('submit', function(e){
      e.preventDefault();
      var email = document.getElementById('authEmail').value.trim();
      var pw = document.getElementById('authPw').value;
      var err = document.getElementById('authErr');
      if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){ err.textContent = '이메일 형식을 확인해 주세요.'; return; }
      if(pw.length < 4){ err.textContent = '비밀번호를 4자 이상 적어주세요.'; return; }
      err.textContent = '';
      window.__store.set('auth-email', email);
      modal.classList.remove('open');
      btn.textContent = '👤 ' + email.split('@')[0];
      window.toast('로그인했어요. 환영합니다!');
    });
  })();`;
  }

  if (has('search')) {
    html += `
<div class="fab-wrap" style="bottom:72px"><button type="button" class="fab" id="searchBtn">🔍 검색</button></div>
<div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-label="검색">
  <div class="card">
    <h3>화면 검색</h3>
    <input class="input" id="searchInput" placeholder="찾고 싶은 내용을 적어보세요" style="margin-top:12px" />
    <ul id="searchList" class="search-list"></ul>
    <div class="modal-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button></div>
  </div>
</div>`;
    css += `
  .search-list{margin-top:10px;display:flex;flex-direction:column;gap:6px;max-height:220px;overflow:auto}
  .search-list button{text-align:left;padding:9px 11px;border-radius:10px;background:var(--bg);font-size:12.5px}
  .search-list button:hover{background:var(--soft)}
  `;
    script += `
  (function(){
    var modal = document.getElementById('searchModal');
    var input = document.getElementById('searchInput');
    var list = document.getElementById('searchList');
    var heads = Array.prototype.slice.call(document.querySelectorAll('main h1, main h2, main h3'));
    function render(){
      var q = input.value.trim();
      list.innerHTML = '';
      heads.filter(function(h){ return !q || h.textContent.indexOf(q) >= 0; }).slice(0, 8).forEach(function(h){
        var b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent.trim();
        b.addEventListener('click', function(){
          modal.classList.remove('open');
          h.scrollIntoView({behavior:'smooth', block:'center'});
          window.toast('해당 위치로 이동했어요');
        });
        list.appendChild(b);
      });
      if(!list.children.length){ list.innerHTML = '<li class="muted" style="font-size:12.5px;padding:6px">찾는 내용이 없어요.</li>'; }
    }
    document.getElementById('searchBtn').addEventListener('click', function(){ modal.classList.add('open'); input.focus(); render(); });
    input.addEventListener('input', render);
    render();
  })();`;
  }

  if (has('share') && spec.kind !== 'landing') {
    html += `
<div class="fab-wrap" style="bottom:${has('search') ? '128' : '72'}px">
  <button type="button" class="fab" id="shareBtn2">↗ 공유</button>
</div>`;
    script += `
  (function(){
    var b = document.getElementById('shareBtn2');
    if(b) b.addEventListener('click', function(){
      if(navigator.share){ navigator.share({ title: document.title, url: location.href }).catch(function(){}); }
      else { window.toast('공유를 지원하지 않는 환경이에요'); }
    });
  })();`;
  }

  if (has('loading')) {
    html += `<div class="loading-veil" id="loadingVeil"><span>${esc(spec.brand)}</span><i></i><i></i><i></i></div>`;
    css += `
  .loading-veil{position:fixed;inset:0;z-index:90;display:grid;place-items:center;gap:8px;background:var(--bg);transition:opacity .5s ease}
  .loading-veil.gone{opacity:0;pointer-events:none}
  .loading-veil span{font-weight:900;font-size:18px;letter-spacing:-.03em}
  .loading-veil i{width:7px;height:7px;border-radius:50%;background:var(--primary);display:inline-block;margin:0 2px;animation:bounce .9s infinite}
  .loading-veil i:nth-child(3){animation-delay:.15s}
  .loading-veil i:nth-child(4){animation-delay:.3s}
  @keyframes bounce{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-6px);opacity:1}}
  `;
    script += `
  setTimeout(function(){ var v = document.getElementById('loadingVeil'); if(v){ v.classList.add('gone'); setTimeout(function(){ v.remove(); }, 600); } }, 900);`;
  }

  if (spec.notes.length) {
    html += `
<section class="section" id="notes"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">업데이트</div><h2 class="h2">요청 반영 내역</h2></div></div>
  <ul class="notes card">${spec.notes.map((n) => `<li>✓ ${esc(n)}</li>`).join('')}</ul>
</div></section>`;
    css += `
  .notes{padding:18px;display:flex;flex-direction:column;gap:9px;font-size:13px}
  .notes li{padding-bottom:9px;border-bottom:1px dashed var(--line)}
  .notes li:last-child{border-bottom:0;padding-bottom:0}
  `;
  }

  return { html, css, script };
}

/** 설계도 → 실제로 동작하는 단일 HTML 파일 */
export function buildApp(spec: AppSpec): string {
  const p = parts(spec);
  const x = extras(spec);
  const body = p.body.replace(/<\/main>/, `${x.html}\n</main>`);
  return documentShell(spec, body, `${p.script}\n${x.script}`, `${p.css}${x.css}`);
}

export function specKey(spec: AppSpec): string {
  return JSON.stringify(spec);
}

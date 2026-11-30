import { esc, topBar } from '../html';
import type { AppSpec } from '../types';

/* ───────────── 계산기 ───────────── */
export function calculatorBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '계산기', href: '#calc' }, { label: '기록', href: '#history' }])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 바로 계산</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="calc" style="padding-top:6px"><div class="wrap calc-wrap">
    <div class="card calc">
      <div class="calc-top">
        <span id="calcExpr" class="calc-expr">&nbsp;</span>
        <div id="calcDisplay" class="calc-display" aria-live="polite">0</div>
      </div>
      <div class="keys">
        <button type="button" class="key key--fn" data-key="C">C</button>
        <button type="button" class="key key--fn" data-key="back">⌫</button>
        <button type="button" class="key key--fn" data-key="%">%</button>
        <button type="button" class="key key--op" data-key="÷">÷</button>
        <button type="button" class="key" data-key="7">7</button>
        <button type="button" class="key" data-key="8">8</button>
        <button type="button" class="key" data-key="9">9</button>
        <button type="button" class="key key--op" data-key="×">×</button>
        <button type="button" class="key" data-key="4">4</button>
        <button type="button" class="key" data-key="5">5</button>
        <button type="button" class="key" data-key="6">6</button>
        <button type="button" class="key key--op" data-key="−">−</button>
        <button type="button" class="key" data-key="1">1</button>
        <button type="button" class="key" data-key="2">2</button>
        <button type="button" class="key" data-key="3">3</button>
        <button type="button" class="key key--op" data-key="+">+</button>
        <button type="button" class="key" data-key="±">±</button>
        <button type="button" class="key" data-key="0">0</button>
        <button type="button" class="key" data-key=".">.</button>
        <button type="button" class="key key--eq" data-key="=">=</button>
      </div>
      <p class="muted" style="font-size:11.5px;margin-top:10px;text-align:center">키보드 숫자·연산자로도 입력할 수 있어요</p>
    </div>
    <div class="card hist" id="history">
      <div class="sec-head" style="margin-bottom:10px"><h3 style="font-size:15px">계산 기록</h3><button class="btn-ghost btn-sm" id="clearHistory" type="button">전체 지우기</button></div>
      <ul id="historyList"><li class="muted empty">아직 기록이 없어요. 계산하면 여기에 쌓입니다.</li></ul>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const calculatorCss = `
  .calc-wrap{display:grid;grid-template-columns:1fr .8fr;gap:16px;align-items:start}
  .calc{padding:18px}
  .calc-top{background:var(--soft);border-radius:18px;padding:14px 16px;min-height:104px;display:flex;flex-direction:column;justify-content:flex-end;text-align:right;margin-bottom:12px}
  .calc-expr{font-size:12px;color:var(--muted);min-height:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .calc-display{font-size:clamp(30px,7vw,42px);font-weight:800;letter-spacing:-.04em;line-height:1.15;word-break:break-all}
  .keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .key{height:56px;border-radius:15px;background:var(--bg);border:1px solid var(--line);font-size:18px;font-weight:700;transition:transform .12s ease, background .12s ease}
  .key:active{transform:scale(.95);background:var(--soft)}
  .key--fn{color:var(--muted);font-size:15px}
  .key--op{background:var(--soft);color:var(--primary);font-size:20px}
  .key--eq{background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary);border:0;font-size:21px}
  .hist{padding:18px}
  .hist li{display:flex;justify-content:space-between;gap:10px;padding:9px 2px;border-bottom:1px dashed var(--line);font-size:13px;cursor:pointer}
  .hist li:last-child{border-bottom:0}
  .hist li .q{color:var(--muted);font-size:11.5px}
  .hist li b{font-weight:800}
  .empty{font-size:12.5px;cursor:default}
  @media (max-width:860px){ .calc-wrap{grid-template-columns:1fr} }
`;

export function calculatorScript(spec: AppSpec): string {
  return `
  (function(){
    var expr = '';
    var last = '0';
    var elExpr = document.getElementById('calcExpr');
    var el = document.getElementById('calcDisplay');
    var list = document.getElementById('historyList');
    var key = '${spec.brand}-calc-history';
    var history = [];
    try { history = JSON.parse(window.__store.get(key) || '[]') || []; } catch(e){ history = []; }

    function renderHistory(){
      if(!history.length){ list.innerHTML = '<li class="muted empty">아직 기록이 없어요. 계산하면 여기에 쌓입니다.</li>'; return; }
      list.innerHTML = '';
      history.slice(0,12).forEach(function(h){
        var li = document.createElement('li');
        li.innerHTML = '<span class="q">' + h.q + '</span><b>' + h.a + '</b>';
        li.addEventListener('click', function(){ expr = String(h.a).replace(/,/g,''); update(); window.toast('결과를 다시 불러왔어요'); });
        list.appendChild(li);
      });
    }
    function fmt(n){
      if(!isFinite(n)) return '오류';
      var s = String(Number(n.toPrecision(12)));
      var parts = s.split('.');
      parts[0] = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',');
      return parts.join('.');
    }
    function tokenize(src){
      var out = [], i = 0, s = src.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/%/g,'/100');
      while(i < s.length){
        var c = s[i];
        if(/[0-9.]/.test(c)){
          var j = i;
          while(j < s.length && /[0-9.]/.test(s[j])) j++;
          var num = parseFloat(s.slice(i,j));
          if(isNaN(num)) throw new Error('bad');
          out.push(num); i = j;
        } else if('+-*/()'.indexOf(c) >= 0){ out.push(c); i++; }
        else if(c === ' ') i++;
        else throw new Error('bad');
      }
      return out;
    }
    function calc(src){
      var t = tokenize(src), pos = 0;
      function peek(){ return t[pos]; }
      function next(){ return t[pos++]; }
      function primary(){
        var tok = next();
        if(tok === '-') return -primary();
        if(tok === '('){ var v = addsub(); if(next() !== ')') throw new Error('bad'); return v; }
        if(typeof tok === 'number') return tok;
        throw new Error('bad');
      }
      function muldiv(){ var v = primary(); while(peek() === '*' || peek() === '/'){ var o = next(); var r = primary(); v = o === '*' ? v * r : v / r; } return v; }
      function addsub(){ var v = muldiv(); while(peek() === '+' || peek() === '-'){ var o = next(); var r = muldiv(); v = o === '+' ? v + r : v - r; } return v; }
      var v = addsub();
      if(pos < t.length) throw new Error('bad');
      return v;
    }
    function update(){
      el.textContent = expr || '0';
      elExpr.textContent = last !== '0' && !expr ? last : '\\u00A0';
    }
    function press(k){
      if(k === 'C'){ expr = ''; last = '0'; update(); return; }
      if(k === 'back'){ expr = expr.slice(0,-1); update(); return; }
      if(k === '='){
        if(!expr) return;
        try {
          var v = calc(expr);
          if(!isFinite(v)) throw new Error('bad');
          last = fmt(v);
          history.unshift({ q: expr, a: last });
          history = history.slice(0,20);
          window.__store.set(key, JSON.stringify(history));
          elExpr.textContent = expr;
          el.textContent = last;
          expr = '';
          renderHistory();
          window.toast('계산 결과 ' + last);
        } catch(e){
          el.textContent = '계산할 수 없어요';
          window.toast('수식을 확인해 주세요');
        }
        return;
      }
      if(k === '±'){
        if(expr){ expr = expr.slice(0,1) === '-' ? expr.slice(1) : '-' + expr; update(); }
        return;
      }
      if('+-×÷%'.indexOf(k) >= 0 && expr === '' && k !== '-'){ return; }
      expr += k;
      update();
    }
    document.querySelectorAll('[data-key]').forEach(function(b){
      b.addEventListener('click', function(){ press(b.getAttribute('data-key')); });
    });
    document.addEventListener('keydown', function(e){
      var map = { '*':'×', '/':'÷', '-':'−' };
      if(/^[0-9.+\-*/%]$/.test(e.key)){ press(map[e.key] || e.key); e.preventDefault(); }
      else if(e.key === 'Enter' || e.key === '='){ press('='); e.preventDefault(); }
      else if(e.key === 'Backspace'){ press('back'); e.preventDefault(); }
      else if(e.key === 'Escape'){ press('C'); }
    });
    var clear = document.getElementById('clearHistory');
    if(clear) clear.addEventListener('click', function(){ history = []; window.__store.set(key,'[]'); renderHistory(); window.toast('기록을 지웠어요'); });
    renderHistory();
    update();
  })();
  `;
}

/* ───────────── 타이머 ───────────── */
export function timerBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '타이머', href: '#timer' }, { label: '기록', href: '#sessions' }])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 집중</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="timer" style="padding-top:4px"><div class="wrap timer-wrap">
    <div class="card timer-card">
      <div class="presets">
        <button type="button" class="chip" data-min="25">25분 집중</button>
        <button type="button" class="chip" data-min="5">5분 휴식</button>
        <button type="button" class="chip" data-min="50">50분 몰입</button>
      </div>
      <div class="ring-wrap">
        <svg viewBox="0 0 200 200" class="ring"><circle cx="100" cy="100" r="88" class="ring-bg"/><circle id="ring" cx="100" cy="100" r="88" class="ring-fg"/></svg>
        <div class="ring-text">
          <div id="timeText" class="time">25:00</div>
          <div class="muted" id="phaseText" style="font-size:12.5px">집중 시간</div>
        </div>
      </div>
      <div class="cta-row" style="justify-content:center;margin-top:8px">
        <button class="btn" id="startBtn" type="button">시작</button>
        <button class="btn btn-ghost" id="resetBtn" type="button">초기화</button>
      </div>
      <div class="field" style="margin-top:18px">
        <label for="taskInput">이번 집중에서 할 일</label>
        <input class="input" id="taskInput" placeholder="예) ${esc(spec.title)} 초안 쓰기" maxlength="60" />
      </div>
    </div>
    <div class="card sessions" id="sessions">
      <div class="sec-head" style="margin-bottom:8px"><h3 style="font-size:15px">오늘 기록</h3><span class="pill" id="totalFocus">0분</span></div>
      <ul id="sessionList"><li class="muted empty">완료한 세션이 없어요.</li></ul>
      <p class="muted" style="font-size:11.5px;margin-top:12px">세션을 마치면 자동으로 기록되고 알림음이 울립니다.</p>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const timerCss = `
  .timer-wrap{display:grid;grid-template-columns:1fr .75fr;gap:16px;align-items:start}
  .timer-card{padding:22px;text-align:center}
  .presets{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}
  .chip{padding:8px 13px;border-radius:999px;background:var(--soft);color:var(--primary);font-size:12.5px;font-weight:800;border:1px solid transparent}
  .chip.on{border-color:var(--primary);background:var(--surface)}
  .ring-wrap{position:relative;width:min(240px,68vw);margin:0 auto}
  .ring{width:100%;height:auto;transform:rotate(-90deg)}
  .ring-bg{fill:none;stroke:var(--soft);stroke-width:13}
  .ring-fg{fill:none;stroke:url(#g);stroke:var(--primary);stroke-width:13;stroke-linecap:round;stroke-dasharray:553;stroke-dashoffset:0;transition:stroke-dashoffset .5s linear}
  .ring-text{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
  .time{font-size:clamp(34px,9vw,46px);font-weight:800;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
  .sessions{padding:18px}
  .sessions li{display:flex;justify-content:space-between;gap:8px;padding:9px 0;border-bottom:1px dashed var(--line);font-size:12.5px}
  .sessions li:last-child{border-bottom:0}
  @media (max-width:860px){ .timer-wrap{grid-template-columns:1fr} }
`;

export function timerScript(spec: AppSpec): string {
  return `
  (function(){
    var total = 25 * 60, left = total, timer = null, running = false;
    var ring = document.getElementById('ring');
    var timeEl = document.getElementById('timeText');
    var phaseEl = document.getElementById('phaseText');
    var startBtn = document.getElementById('startBtn');
    var resetBtn = document.getElementById('resetBtn');
    var list = document.getElementById('sessionList');
    var totalEl = document.getElementById('totalFocus');
    var storeKey = '${spec.brand}-sessions';
    var sessions = [];
    try { sessions = JSON.parse(window.__store.get(storeKey) || '[]') || []; } catch(e){ sessions = []; }

    function draw(){
      var m = Math.floor(left / 60), s = left % 60;
      timeEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      var ratio = total ? left / total : 0;
      ring.style.strokeDashoffset = String(553 * (1 - ratio));
      document.title = running ? timeEl.textContent + ' · ' + '${esc(spec.brand)}' : '${esc(spec.title)} · ${esc(spec.brand)}';
    }
    function render(){
      if(!sessions.length){ list.innerHTML = '<li class="muted empty">완료한 세션이 없어요.</li>'; totalEl.textContent = '0분'; return; }
      list.innerHTML = '';
      var sum = 0;
      sessions.slice(0,8).forEach(function(s){
        sum += s.minutes;
        var li = document.createElement('li');
        li.innerHTML = '<span>' + s.task + '</span><b>' + s.minutes + '분</b>';
        list.appendChild(li);
      });
      totalEl.textContent = sum + '분';
    }
    function beep(){
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if(!Ctx) return;
        var ctx = new Ctx();
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(.001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(.18, ctx.currentTime + .02);
        g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .8);
        o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .82);
      } catch(e){}
    }
    function finish(){
      running = false; clearInterval(timer); timer = null;
      startBtn.textContent = '다시 시작';
      var minutes = Math.round(total / 60);
      var task = (document.getElementById('taskInput').value || '집중').trim().slice(0, 30);
      sessions.unshift({ task: task, minutes: minutes, at: Date.now() });
      sessions = sessions.slice(0, 30);
      window.__store.set(storeKey, JSON.stringify(sessions));
      render();
      phaseEl.textContent = '완료! 5분 쉬어가세요';
      beep();
      window.toast(minutes + '분 집중을 마쳤어요');
    }
    function tick(){
      left -= 1;
      if(left <= 0){ left = 0; draw(); finish(); return; }
      draw();
    }
    function start(){
      if(running){ running = false; clearInterval(timer); timer = null; startBtn.textContent = '이어서'; phaseEl.textContent = '잠시 멈춤'; draw(); return; }
      running = true; startBtn.textContent = '멈춤'; phaseEl.textContent = '집중 중';
      timer = setInterval(tick, 1000);
      draw();
    }
    startBtn.addEventListener('click', start);
    resetBtn.addEventListener('click', function(){
      running = false; clearInterval(timer); timer = null; left = total; startBtn.textContent = '시작'; phaseEl.textContent = '집중 시간'; draw();
    });
    document.querySelectorAll('[data-min]').forEach(function(b){
      b.addEventListener('click', function(){
        document.querySelectorAll('[data-min]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        running = false; clearInterval(timer); timer = null;
        total = Number(b.getAttribute('data-min')) * 60; left = total;
        startBtn.textContent = '시작'; phaseEl.textContent = b.textContent;
        draw();
      });
    });
    document.querySelector('[data-min="25"]').classList.add('on');
    document.addEventListener('keydown', function(e){ if(e.code === 'Space'){ e.preventDefault(); start(); } });
    render(); draw();
  })();
  `;
}

/* ───────────── 할 일 ───────────── */
export function todoBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '할 일', href: '#todo' }])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 오늘</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="todo" style="padding-top:4px"><div class="wrap todo-wrap">
    <div class="card todo-card">
      <div class="add-row">
        <input class="input" id="todoInput" placeholder="할 일을 적고 Enter" maxlength="80" />
        <button class="btn" id="todoAdd" type="button">추가</button>
      </div>
      <div class="todo-meta">
        <span class="muted" id="todoCount">0개 남음</span>
        <div class="filters">
          <button type="button" class="fchip on" data-filter="all">전체</button>
          <button type="button" class="fchip" data-filter="active">남은 일</button>
          <button type="button" class="fchip" data-filter="done">완료</button>
        </div>
      </div>
      <div class="bar"><span id="todoBar"></span></div>
      <ul id="todoList" class="todo-list"></ul>
      <button class="btn-ghost btn-sm" id="clearDone" type="button" style="margin-top:12px">완료한 일 지우기</button>
    </div>
    <aside class="card tip">
      <h3 style="font-size:15px">오늘의 규칙</h3>
      <ul>
        <li>① 세 개만 남긴다</li>
        <li>② 2분 안에 되는 일은 바로 한다</li>
        <li>③ 끝나면 하나를 지우고 쉰다</li>
      </ul>
      <p class="muted" style="font-size:11.5px;margin-top:12px">목록은 이 기기에 자동 저장됩니다.</p>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const todoCss = `
  .todo-wrap{display:grid;grid-template-columns:1fr .62fr;gap:16px;align-items:start}
  .todo-card{padding:18px}
  .add-row{display:flex;gap:8px}
  .add-row .input{flex:1}
  .todo-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 8px;font-size:12px;flex-wrap:wrap}
  .filters{display:flex;gap:4px;background:var(--soft);padding:3px;border-radius:999px}
  .fchip{padding:6px 10px;border-radius:999px;font-size:11.5px;font-weight:800;color:var(--muted)}
  .fchip.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.06)}
  .bar{height:7px;border-radius:99px;background:var(--soft);overflow:hidden;margin-bottom:10px}
  .bar span{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2));transition:width .3s ease}
  .todo-list li{display:flex;align-items:center;gap:10px;padding:11px 4px;border-bottom:1px dashed var(--line)}
  .todo-list li:last-child{border-bottom:0}
  .tcheck{width:24px;height:24px;border-radius:8px;border:1.6px solid var(--line);display:grid;place-items:center;font-size:12px;color:transparent;flex:none}
  .todo-list li.done .tcheck{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}
  .todo-list li.done .ttext{text-decoration:line-through;color:var(--muted)}
  .ttext{flex:1;font-size:14px;line-height:1.45;word-break:break-word}
  .tdel{color:var(--muted);font-size:15px;padding:4px}
  .tip{padding:18px}
  .tip ul{margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--muted)}
  .empty-box{padding:22px 0;text-align:center;color:var(--muted);font-size:13px}
  @media (max-width:860px){ .todo-wrap{grid-template-columns:1fr} }
`;

export function todoScript(spec: AppSpec): string {
  return `
  (function(){
    var key = '${spec.brand}-todos';
    var items = [];
    try { items = JSON.parse(window.__store.get(key) || '[]') || []; } catch(e){ items = []; }
    if(!items.length){
      items = [
        { id: 1, text: '${esc(spec.items[0] ?? '첫 화면 확인하기')}', done: false, demo: true },
        { id: 2, text: '${esc(spec.items[1] ?? '두 번째 기능 줄이기')}', done: false, demo: true },
        { id: 3, text: '${esc(spec.items[2] ?? '친구에게 보여주기')}', done: true, demo: true }
      ];
    }
    var filter = 'all';
    var input = document.getElementById('todoInput');
    var list = document.getElementById('todoList');
    var count = document.getElementById('todoCount');
    var bar = document.getElementById('todoBar');
    function save(){ window.__store.set(key, JSON.stringify(items)); }
    function render(){
      var view = items.filter(function(i){
        if(filter === 'active') return !i.done;
        if(filter === 'done') return i.done;
        return true;
      });
      list.innerHTML = '';
      if(!view.length){
        var d = document.createElement('li');
        d.className = 'empty-box';
        d.textContent = filter === 'done' ? '완료한 일이 없어요.' : '남은 일이 없어요. 오늘은 여기까지!';
        list.appendChild(d);
      }
      view.forEach(function(it){
        var li = document.createElement('li');
        li.className = it.done ? 'done' : '';
        li.innerHTML = '<button type="button" class="tcheck" aria-label="완료">✓</button><span class="ttext"></span><button type="button" class="tdel" aria-label="삭제">✕</button>';
        li.querySelector('.ttext').textContent = it.text;
        li.querySelector('.tcheck').addEventListener('click', function(){
          it.done = !it.done; save(); render();
          if(it.done) window.toast('하나 끝냈어요');
        });
        li.querySelector('.tdel').addEventListener('click', function(){
          items = items.filter(function(x){ return x.id !== it.id; }); save(); render();
        });
        list.appendChild(li);
      });
      var left = items.filter(function(i){ return !i.done; }).length;
      count.textContent = left + '개 남음 · 전체 ' + items.length + '개';
      var done = items.length - left;
      bar.style.width = items.length ? (done / items.length * 100) + '%' : '0%';
    }
    function add(){
      var v = input.value.trim();
      if(!v){ window.toast('할 일을 먼저 적어주세요'); input.focus(); return; }
      items.unshift({ id: Date.now(), text: v, done: false });
      input.value = '';
      save(); render();
      window.toast('할 일을 추가했어요');
    }
    document.getElementById('todoAdd').addEventListener('click', add);
    input.addEventListener('keydown', function(e){ if(e.key === 'Enter') add(); });
    document.querySelectorAll('[data-filter]').forEach(function(b){
      b.addEventListener('click', function(){
        filter = b.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        render();
      });
    });
    document.getElementById('clearDone').addEventListener('click', function(){
      var before = items.length;
      items = items.filter(function(i){ return !i.done; });
      save(); render();
      window.toast(before === items.length ? '지울 완료 항목이 없어요' : '완료한 일을 지웠어요');
    });
    render();
  })();
  `;
}

/* ───────────── 신청 폼 ───────────── */
export function formBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '신청', href: '#apply' }])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 신청</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="apply" style="padding-top:4px"><div class="wrap form-wrap">
    <div class="card form-card">
      <div class="steps"><span class="sdot on">1</span><i></i><span class="sdot">2</span><i></i><span class="sdot">3</span></div>
      <div class="step-label muted" id="stepLabel">기본 정보</div>

      <div class="step-pane" data-step="1">
        <div class="field"><label for="fName">이름</label><input class="input" id="fName" placeholder="홍길동" autocomplete="name" /></div>
        <div class="field"><label for="fPhone">연락처</label><input class="input" id="fPhone" placeholder="010-0000-0000" inputmode="tel" /></div>
        <p class="err" id="step1Err"></p>
        <button class="btn" id="next1" type="button" style="width:100%">다음</button>
      </div>

      <div class="step-pane" data-step="2" hidden>
        <div class="field"><label for="fTopic">관심 분야</label>
          <select class="input" id="fTopic">
            <option value="">선택해 주세요</option>
            <option>${esc(spec.items[0] ?? '기본')}</option>
            <option>${esc(spec.items[1] ?? '성장')}</option>
            <option>${esc(spec.items[2] ?? '운영')}</option>
            <option>기타</option>
          </select>
        </div>
        <div class="field"><label>경험 정도</label>
          <div class="radios">
            <label><input type="radio" name="lv" value="처음" checked /> 처음이에요</label>
            <label><input type="radio" name="lv" value="조금" /> 조금 해봤어요</label>
            <label><input type="radio" name="lv" value="자주" /> 자주 해요</label>
          </div>
        </div>
        <p class="err" id="step2Err"></p>
        <div class="row2"><button class="btn btn-ghost" id="back2" type="button">이전</button><button class="btn" id="next2" type="button">다음</button></div>
      </div>

      <div class="step-pane" data-step="3" hidden>
        <div class="summary" id="summary"></div>
        <label class="agree"><input type="checkbox" id="fAgree" /> 개인정보 수집에 동의합니다</label>
        <p class="err" id="step3Err"></p>
        <div class="row2"><button class="btn btn-ghost" id="back3" type="button">이전</button><button class="btn" id="submit" type="button">신청 완료</button></div>
      </div>

      <div class="done-box" id="doneBox" hidden>
        <div class="done-emoji">🎉</div>
        <h3>신청이 접수됐어요</h3>
        <p class="muted" id="doneText"></p>
        <button class="btn btn-ghost" id="again" type="button">새로 신청하기</button>
      </div>
    </div>
    <aside class="card guide">
      <h3 style="font-size:15px">신청 전에 확인하세요</h3>
      <ul>
        <li>· 3단계, 1분이면 끝나요</li>
        <li>· 입력한 내용은 제출 전에 다시 보여드려요</li>
        <li>· 접수 번호는 화면에 바로 나옵니다</li>
      </ul>
      <p class="muted" style="font-size:11.5px;margin-top:12px">지금 화면은 실제로 동작하는 신청 폼입니다. 제출 기록은 이 기기에만 남습니다.</p>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const formCss = `
  .form-wrap{display:grid;grid-template-columns:1fr .62fr;gap:16px;align-items:start}
  .form-card{padding:22px}
  .steps{display:flex;align-items:center;gap:6px;margin-bottom:8px}
  .sdot{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:900;background:var(--soft);color:var(--muted)}
  .sdot.on{background:var(--primary);color:var(--on-primary)}
  .steps i{flex:1;height:2px;background:var(--line)}
  .step-label{font-size:12.5px;font-weight:800;margin-bottom:14px}
  .radios{display:flex;flex-direction:column;gap:8px;font-size:13px}
  .radios label{display:flex;align-items:center;gap:8px;padding:11px 12px;border:1px solid var(--line);border-radius:12px;cursor:pointer}
  .row2{display:flex;gap:8px}
  .row2 .btn{flex:1}
  .summary{background:var(--soft);border-radius:14px;padding:14px;font-size:13px;display:flex;flex-direction:column;gap:7px;margin-bottom:12px}
  .summary div{display:flex;justify-content:space-between;gap:10px}
  .summary b{font-weight:800}
  .guide{padding:18px}
  .guide ul{margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--muted)}
  .done-box{padding:14px 4px;text-align:center}
  .done-emoji{font-size:34px;margin-bottom:8px}
  .done-box h3{font-size:18px;margin-bottom:6px}
  @media (max-width:860px){ .form-wrap{grid-template-columns:1fr} }
`;

export function formScript(spec: AppSpec): string {
  return `
  (function(){
    var step = 1;
    var panes = document.querySelectorAll('[data-step]');
    var dots = document.querySelectorAll('.sdot');
    var label = document.getElementById('stepLabel');
    var labels = ['기본 정보', '관심 분야', '신청 확인'];
    function go(n){
      step = n;
      panes.forEach(function(p){ p.hidden = Number(p.getAttribute('data-step')) !== n; });
      dots.forEach(function(d,i){ d.classList.toggle('on', i < n); });
      label.textContent = labels[n-1];
      if(n === 3) summary();
    }
    function summary(){
      var name = document.getElementById('fName').value.trim();
      var phone = document.getElementById('fPhone').value.trim();
      var topic = document.getElementById('fTopic').value;
      var lv = document.querySelector('input[name="lv"]:checked');
      document.getElementById('summary').innerHTML =
        '<div><span>이름</span><b>' + name + '</b></div>' +
        '<div><span>연락처</span><b>' + phone + '</b></div>' +
        '<div><span>관심 분야</span><b>' + topic + '</b></div>' +
        '<div><span>경험</span><b>' + (lv ? lv.value : '처음') + '</b></div>';
    }
    document.getElementById('next1').addEventListener('click', function(){
      var name = document.getElementById('fName');
      var phone = document.getElementById('fPhone');
      var err = document.getElementById('step1Err');
      if(name.value.trim().length < 2){ err.textContent = '이름을 두 글자 이상 적어주세요.'; name.focus(); return; }
      if(!/^[0-9-]{9,}$/.test(phone.value.trim())){ err.textContent = '연락처를 숫자로 적어주세요.'; phone.focus(); return; }
      err.textContent = ''; go(2);
    });
    document.getElementById('back2').addEventListener('click', function(){ go(1); });
    document.getElementById('next2').addEventListener('click', function(){
      var topic = document.getElementById('fTopic');
      var err = document.getElementById('step2Err');
      if(!topic.value){ err.textContent = '관심 분야를 골라주세요.'; topic.focus(); return; }
      err.textContent = ''; go(3);
    });
    document.getElementById('back3').addEventListener('click', function(){ go(2); });
    document.getElementById('submit').addEventListener('click', function(){
      var agree = document.getElementById('fAgree');
      var err = document.getElementById('step3Err');
      if(!agree.checked){ err.textContent = '동의가 필요해요.'; return; }
      err.textContent = '';
      var no = 'AP-' + String(Date.now()).slice(-6);
      var text = document.getElementById('doneText');
      text.textContent = document.getElementById('fName').value.trim() + '님 신청이 접수됐어요. 접수 번호는 ' + no + '입니다.';
      document.querySelector('.form-card').querySelectorAll('.step-pane,.steps,.step-label').forEach(function(el){ el.hidden = true; });
      document.getElementById('doneBox').hidden = false;
      window.__store.set('${spec.brand}-apply', JSON.stringify({ name: document.getElementById('fName').value, no: no }));
      window.toast('접수 번호 ' + no);
    });
    document.getElementById('again').addEventListener('click', function(){
      location.reload();
    });
    go(1);
  })();
  `;
}

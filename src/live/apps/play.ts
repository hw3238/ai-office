import { esc, topBar } from '../html';
import type { AppSpec } from '../types';

/* ───────────── 진단 퀴즈 ───────────── */
interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export function quizQuestions(spec: AppSpec): QuizQ[] {
  const a = spec.audience;
  const items = spec.items.length >= 3 ? spec.items : ['첫 실행', '반복 사용', '결과 공유'];
  return [
    {
      q: `${a}에게 가장 먼저 보여줘야 하는 것은?`,
      options: ['기능 목록 전체', `첫 화면에서 바로 보이는 결과`, '가격표', '회사 연혁'],
      answer: 1,
      why: `${a}는 설명을 읽기 전에 결과를 먼저 봅니다. 첫 화면에서 결과가 보여야 다음 행동이 생깁니다.`,
    },
    {
      q: `이번 주에 남겨야 할 기능은 몇 개가 적당할까요?`,
      options: ['10개 이상', '5개', '2~3개', '없음'],
      answer: 2,
      why: '2~3개만 남기면 이번 주 안에 실제로 확인할 수 있고, 반응을 보고 다음을 정할 수 있습니다.',
    },
    {
      q: `‘${items[0]}’을 확인하는 가장 빠른 방법은?`,
      options: ['지인 10명에게 직접 보여주기', '광고 집행', '로고 다시 만들기', '다음 달로 미루기'],
      answer: 0,
      why: '사람 10명에게 직접 보여주는 것이 가장 빠르고 저렴한 검증입니다.',
    },
    {
      q: `반응이 기대보다 낮을 때 먼저 바꿔야 하는 것은?`,
      options: ['서비스 이름', '첫 문장과 첫 화면', '전체 구조', '팀 구성'],
      answer: 1,
      why: '구조를 바꾸기 전에 첫 문장과 첫 화면을 먼저 고칩니다. 대부분 여기서 이탈이 생깁니다.',
    },
    {
      q: `${a}에게 신뢰를 주는 요소로 가장 알맞은 것은?`,
      options: ['긴 설명', '영문 용어', `실제 사용 장면과 후기`, '화려한 애니메이션'],
      answer: 2,
      why: '실제 사용 장면과 짧은 후기가 설명보다 오래 남습니다.',
    },
  ];
}

export function quizBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '진단', href: '#quiz' }])}
<main>
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 5문항</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="quiz" style="padding-top:4px"><div class="wrap quiz-wrap">
    <div class="card quiz-card">
      <div class="qhead"><span class="muted" id="qIndex">1 / 5</span><div class="qbar"><span id="qbar"></span></div></div>
      <h2 id="quizQ" class="qtext"></h2>
      <div id="quizOpts" class="opts"></div>
      <div class="feedback" id="feedback" hidden></div>
      <button class="btn" id="quizNext" type="button" style="width:100%;margin-top:14px" hidden>다음 문항</button>
    </div>
    <div class="card result" id="quizResult" hidden>
      <div class="score-ring"><b id="scoreNum">0</b><span>/ 5</span></div>
      <h3 id="scoreTitle">진단 결과</h3>
      <p class="muted" id="scoreText"></p>
      <button class="btn btn-ghost" id="quizRetry" type="button">다시 진단하기</button>
    </div>
    <aside class="card tip" id="quizTip">
      <h3 style="font-size:15px">진단 기준</h3>
      <ul>
        <li>· 정답보다 ‘지금 무엇을 먼저 할지’를 확인합니다</li>
        <li>· 5문항, 1분이면 끝나요</li>
        <li>· 틀린 문항은 해설로 바로 알려드려요</li>
      </ul>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const quizCss = `
  .quiz-wrap{display:grid;grid-template-columns:1fr .5fr;gap:16px;align-items:start}
  .quiz-card{padding:22px}
  .qhead{display:flex;align-items:center;gap:10px;margin-bottom:16px}
  .qhead .muted{font-size:12px;font-weight:800;white-space:nowrap}
  .qbar{flex:1;height:7px;border-radius:99px;background:var(--soft);overflow:hidden}
  .qbar span{display:block;height:100%;width:20%;background:linear-gradient(90deg,var(--primary),var(--primary2));border-radius:99px;transition:width .3s}
  .qtext{font-size:clamp(18px,3.4vw,23px);line-height:1.4;letter-spacing:-.03em;margin-bottom:16px}
  .opts{display:flex;flex-direction:column;gap:8px}
  .opt{text-align:left;padding:13px 15px;border-radius:14px;border:1px solid var(--line);background:var(--bg);font-size:13.5px;font-weight:600;transition:.15s;display:flex;gap:9px;align-items:center}
  .opt:hover{border-color:var(--primary)}
  .opt .num{width:22px;height:22px;border-radius:7px;background:var(--soft);color:var(--primary);font-size:11px;font-weight:900;display:grid;place-items:center;flex:none}
  .opt.right{border-color:#2E9C77;background:#EFFAF4}
  .opt.wrong{border-color:#D6574B;background:#FFF2F0}
  .opt:disabled{cursor:default}
  .feedback{margin-top:12px;padding:12px 14px;border-radius:13px;background:var(--soft);font-size:12.5px;line-height:1.6;color:var(--ink)}
  .result{padding:26px;text-align:center}
  .score-ring{width:104px;height:104px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;background:var(--soft);border:6px solid var(--primary)}
  .score-ring b{font-size:30px;letter-spacing:-.04em}
  .score-ring span{font-size:11px;color:var(--muted)}
  .result h3{font-size:18px;margin-bottom:8px}
  .result .btn{margin-top:16px}
  .tip{padding:18px}
  .tip ul{margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--muted)}
  @media (max-width:860px){ .quiz-wrap{grid-template-columns:1fr} }
`;

export function quizScript(spec: AppSpec): string {
  const questions = quizQuestions(spec);
  return `
  (function(){
    var qs = ${JSON.stringify(questions)};
    var i = 0, score = 0, answered = false;
    var qEl = document.getElementById('quizQ');
    var optEl = document.getElementById('quizOpts');
    var idxEl = document.getElementById('qIndex');
    var barEl = document.getElementById('qbar');
    var fb = document.getElementById('feedback');
    var nextBtn = document.getElementById('quizNext');
    var resultEl = document.getElementById('quizResult');
    var cardEl = document.querySelector('.quiz-card');

    function render(){
      answered = false;
      var q = qs[i];
      idxEl.textContent = (i + 1) + ' / ' + qs.length;
      barEl.style.width = ((i + 1) / qs.length * 100) + '%';
      qEl.textContent = q.q;
      fb.hidden = true;
      nextBtn.hidden = true;
      nextBtn.textContent = i === qs.length - 1 ? '결과 보기' : '다음 문항';
      optEl.innerHTML = '';
      q.options.forEach(function(op, n){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'opt';
        b.innerHTML = '<span class="num">' + (n + 1) + '</span><span></span>';
        b.querySelector('span:last-child').textContent = op;
        b.addEventListener('click', function(){ pick(n, b); });
        optEl.appendChild(b);
      });
    }
    function pick(n, btn){
      if(answered) return;
      answered = true;
      var q = qs[i];
      var right = n === q.answer;
      if(right) score += 1;
      Array.prototype.forEach.call(optEl.children, function(el, k){
        el.disabled = true;
        if(k === q.answer) el.classList.add('right');
        if(k === n && !right) el.classList.add('wrong');
      });
      fb.hidden = false;
      fb.innerHTML = '<b>' + (right ? '정답이에요. ' : '조금 달라요. ') + '</b>' + q.why;
      nextBtn.hidden = false;
    }
    nextBtn.addEventListener('click', function(){
      if(i < qs.length - 1){ i += 1; render(); return; }
      cardEl.hidden = true;
      resultEl.hidden = false;
      document.getElementById('quizTip').hidden = true;
      document.getElementById('scoreNum').textContent = score;
      var title = score >= 4 ? '지금 바로 시작해도 좋아요' : score >= 2 ? '방향은 좋아요, 순서만 정리해요' : '첫 화면부터 다시 보면 좋아요';
      document.getElementById('scoreTitle').textContent = title;
      document.getElementById('scoreText').textContent = '5문항 중 ' + score + '문항을 맞혔어요. 틀린 문항의 해설을 다시 읽으면 다음 행동이 분명해집니다.';
      window.toast('진단 완료 · ' + score + '/5');
      resultEl.scrollIntoView({behavior:'smooth', block:'center'});
    });
    document.getElementById('quizRetry').addEventListener('click', function(){
      i = 0; score = 0;
      resultEl.hidden = true; cardEl.hidden = false;
      document.getElementById('quizTip').hidden = false;
      render();
    });
    render();
  })();
  `;
}

/* ───────────── 기억력 미니게임 ───────────── */
export function gameBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '게임', href: '#game' }])}
<main>
  <section class="hero" style="padding-bottom:4px"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 3분</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="game" style="padding-top:4px"><div class="wrap game-wrap">
    <div class="card game-card">
      <div class="game-top">
        <div class="metric"><span>남은 쌍</span><b id="pairsLeft">8</b></div>
        <div class="metric"><span>시도</span><b id="moves">0</b></div>
        <div class="metric"><span>시간</span><b id="gameTime">0:00</b></div>
        <button class="btn btn-ghost btn-sm" id="gameRestart" type="button">새 게임</button>
      </div>
      <div class="board" id="board" role="grid" aria-label="카드 뒤집기 게임"></div>
      <p class="muted" style="font-size:11.5px;text-align:center;margin-top:12px">같은 그림 두 장을 찾으면 사라져요. 8쌍을 모두 맞히면 기록이 저장됩니다.</p>
    </div>
    <aside class="card best">
      <h3 style="font-size:15px">최고 기록</h3>
      <div class="best-row"><span>가장 적은 시도</span><b id="bestMoves">-</b></div>
      <div class="best-row"><span>가장 빠른 시간</span><b id="bestTime">-</b></div>
      <div class="best-row"><span>플레이 횟수</span><b id="plays">0</b></div>
      <p class="muted" style="font-size:11.5px;margin-top:12px">기록은 이 기기에 저장됩니다.</p>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const gameCss = `
  .game-wrap{display:grid;grid-template-columns:1fr .48fr;gap:16px;align-items:start}
  .game-card{padding:18px}
  .game-top{display:flex;align-items:center;gap:14px;margin-bottom:14px;flex-wrap:wrap}
  .metric{display:flex;flex-direction:column;gap:2px}
  .metric span{font-size:10.5px;color:var(--muted);font-weight:700}
  .metric b{font-size:18px;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
  .game-top .btn{margin-left:auto}
  .board{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
  .cell{aspect-ratio:1;border-radius:14px;background:var(--soft);display:grid;place-items:center;font-size:26px;cursor:pointer;transition:transform .2s ease, background .2s ease;user-select:none}
  .cell::after{content:'?';font-size:15px;font-weight:900;color:var(--muted)}
  .cell.flip{background:var(--surface);border:1px solid var(--line);transform:rotateY(0)}
  .cell.flip::after{content:none}
  .cell.done{background:linear-gradient(135deg,var(--primary),var(--primary2));opacity:.9}
  .cell.done::after{content:none}
  .cell:active{transform:scale(.96)}
  .best{padding:18px}
  .best-row{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px dashed var(--line);font-size:12.5px;color:var(--muted)}
  .best-row b{color:var(--ink)}
  @media (max-width:860px){ .game-wrap{grid-template-columns:1fr} }
`;

export function gameScript(spec: AppSpec): string {
  return `
  (function(){
    var icons = ['🍑','🌿','☕','🌙','🍀','✨','🍋','🫧'];
    var board = document.getElementById('board');
    var movesEl = document.getElementById('moves');
    var timeEl = document.getElementById('gameTime');
    var pairsEl = document.getElementById('pairsLeft');
    var bestKey = '${spec.brand}-memory-best';
    var best = { moves: null, time: null, plays: 0 };
    try { var raw = window.__store.get(bestKey); if(raw) best = JSON.parse(raw); } catch(e){}
    var first = null, lock = false, moves = 0, matched = 0, started = 0, tick = null;

    function fmt(sec){ var m = Math.floor(sec/60), s = sec % 60; return m + ':' + (s<10?'0':'') + s; }
    function renderBest(){
      document.getElementById('bestMoves').textContent = best.moves ? best.moves + '회' : '-';
      document.getElementById('bestTime').textContent = best.time ? fmt(best.time) : '-';
      document.getElementById('plays').textContent = best.plays || 0;
    }
    function startClock(){
      if(tick) return;
      started = Date.now();
      tick = setInterval(function(){ timeEl.textContent = fmt(Math.floor((Date.now() - started) / 1000)); }, 500);
    }
    function newGame(){
      clearInterval(tick); tick = null;
      first = null; lock = false; moves = 0; matched = 0;
      movesEl.textContent = '0'; pairsEl.textContent = '8'; timeEl.textContent = '0:00';
      var cards = icons.concat(icons).map(function(ic){ return { ic: ic, done: false }; });
      for(var i = cards.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = cards[i]; cards[i] = cards[j]; cards[j] = t; }
      board.innerHTML = '';
      cards.forEach(function(c){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'cell'; b.setAttribute('aria-label', '카드');
        b.textContent = c.ic;
        b.dataset.ic = c.ic;
        b.addEventListener('click', function(){ flip(b); });
        board.appendChild(b);
      });
    }
    function flip(el){
      if(lock || el.classList.contains('flip') || el.classList.contains('done')) return;
      startClock();
      el.classList.add('flip');
      if(!first){ first = el; return; }
      moves += 1; movesEl.textContent = String(moves);
      if(first.dataset.ic === el.dataset.ic){
        var a = first; first = null;
        setTimeout(function(){ a.classList.add('done'); el.classList.add('done'); matched += 1; pairsEl.textContent = String(8 - matched); if(matched === 8) win(); }, 260);
        return;
      }
      lock = true;
      var prev = first; first = null;
      setTimeout(function(){
        prev.classList.remove('flip'); el.classList.remove('flip'); lock = false;
      }, 620);
    }
    function win(){
      clearInterval(tick); tick = null;
      var sec = Math.max(1, Math.floor((Date.now() - started) / 1000));
      var improved = (best.moves === null || moves < best.moves) || (best.time === null || sec < best.time);
      if(best.moves === null || moves < best.moves) best.moves = moves;
      if(best.time === null || sec < best.time) best.time = sec;
      best.plays = (best.plays || 0) + 1;
      window.__store.set(bestKey, JSON.stringify(best));
      renderBest();
      window.toast('완성! ' + moves + '번 시도 · ' + fmt(sec) + (improved ? ' · 최고 기록!' : ''));
    }
    document.getElementById('gameRestart').addEventListener('click', newGame);
    renderBest(); newGame();
  })();
  `;
}

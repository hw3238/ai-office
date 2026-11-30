import { esc, topBar } from '../html';
import type { AppSpec } from '../types';

/* ───────────── 대시보드 ───────────── */
export function dashboardBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '요약', href: '#kpi' }, { label: '추이', href: '#chart' }, { label: '목록', href: '#table' }])}
<main>
  <section class="hero" style="padding-bottom:8px"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 실시간 요약</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>

  <section class="section" id="kpi" style="padding-top:8px"><div class="wrap">
    <div class="sec-head">
      <div class="tabs" role="tablist">
        <button type="button" class="tab on" data-period="today">오늘</button>
        <button type="button" class="tab" data-period="week">7일</button>
        <button type="button" class="tab" data-period="month">30일</button>
      </div>
      <button class="btn btn-ghost btn-sm" id="exportCsv" type="button">CSV 내려받기</button>
    </div>
    <div class="grid g2 kpis">
      <div class="card kpi"><span>방문자</span><b id="kpiVisit">0</b><i class="up" id="kpiVisitD">+0%</i></div>
      <div class="card kpi"><span>전환</span><b id="kpiConv">0</b><i class="up" id="kpiConvD">+0%</i></div>
      <div class="card kpi"><span>매출</span><b id="kpiRev">0원</b><i class="up" id="kpiRevD">+0%</i></div>
      <div class="card kpi"><span>재방문</span><b id="kpiRet">0%</b><i class="up" id="kpiRetD">+0%</i></div>
    </div>
  </div></section>

  <section class="section" id="chart" style="padding-top:4px"><div class="wrap grid g2">
    <div class="card chart-card">
      <div class="sec-head" style="margin-bottom:6px"><h3 style="font-size:15px">방문자 추이</h3><span class="muted" id="chartRange" style="font-size:12px">최근 7일</span></div>
      <svg id="lineChart" viewBox="0 0 340 150" preserveAspectRatio="none" class="chart"></svg>
      <div class="chart-legend"><span><i style="background:var(--primary)"></i>방문</span><span><i style="background:var(--primary2)"></i>전환</span></div>
    </div>
    <div class="card bars-card">
      <h3 style="font-size:15px;margin-bottom:12px">채널 비중</h3>
      <div id="bars"></div>
    </div>
  </div></section>

  <section class="section" id="table" style="padding-top:4px"><div class="wrap card table-card">
    <div class="sec-head">
      <h3 style="font-size:15px">최근 기록</h3>
      <div class="table-tools">
        <input class="input" id="search" placeholder="이름 검색" style="max-width:170px;padding:9px 12px;font-size:12.5px" />
        <div class="tabs">
          <button type="button" class="tab on" data-status="all">전체</button>
          <button type="button" class="tab" data-status="진행">진행</button>
          <button type="button" class="tab" data-status="완료">완료</button>
        </div>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>이름</th><th>채널</th><th>인원</th><th>전환율</th><th>상태</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const dashboardCss = `
  .tabs{display:inline-flex;background:var(--soft);border-radius:999px;padding:3px;gap:2px}
  .tab{padding:7px 12px;border-radius:999px;font-size:12px;font-weight:800;color:var(--muted)}
  .tab.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 5px rgba(0,0,0,.07)}
  .kpis{grid-template-columns:repeat(4,minmax(0,1fr))}
  .kpi{padding:16px;display:flex;flex-direction:column;gap:5px}
  .kpi span{font-size:12px;color:var(--muted);font-weight:700}
  .kpi b{font-size:clamp(19px,3.4vw,25px);letter-spacing:-.04em}
  .kpi i{font-style:normal;font-size:11.5px;font-weight:800;color:#2E9C77}
  .kpi i.down{color:#D6574B}
  .chart-card,.bars-card{padding:18px}
  .chart{width:100%;height:170px}
  .chart-legend{display:flex;gap:14px;font-size:11.5px;color:var(--muted);margin-top:6px}
  .chart-legend span{display:flex;align-items:center;gap:5px}
  .chart-legend i{width:8px;height:8px;border-radius:50%;display:inline-block}
  .bars-card .bar-row{display:flex;flex-direction:column;gap:5px;margin-bottom:11px;font-size:12px}
  .bar-row .bl{display:flex;justify-content:space-between;gap:8px;color:var(--muted)}
  .bar-row .bl b{color:var(--ink)}
  .bar-row .track{height:8px;background:var(--soft);border-radius:99px;overflow:hidden}
  .bar-row .track span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2))}
  .table-card{padding:18px}
  .table-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .table-wrap{overflow-x:auto}
  table{width:100%;border-collapse:collapse;font-size:12.5px}
  th{text-align:left;color:var(--muted);font-size:11px;font-weight:800;padding:8px 6px;border-bottom:1px solid var(--line);white-space:nowrap}
  td{padding:11px 6px;border-bottom:1px dashed var(--line);white-space:nowrap}
  td b{font-weight:800}
  .tag{display:inline-block;padding:3px 8px;border-radius:999px;font-size:10.5px;font-weight:800;background:var(--soft);color:var(--primary)}
  .tag.done{background:#E9F7F0;color:#2E9C77}
  @media (max-width:860px){ .kpis{grid-template-columns:repeat(2,1fr)} }
`;

export function dashboardScript(spec: AppSpec): string {
  return `
  (function(){
    var data = {
      today:{visit:[120,180,160,240,300,360,420], conv:[12,21,18,30,38,44,52], kpi:[420, 11.8, 1840000, 34]},
      week:{visit:[820,940,1020,980,1240,1480,1620], conv:[86,102,118,124,150,186,204], kpi:[10420, 12.6, 8420000, 38]},
      month:{visit:[3200,3800,3600,4200,4800,5400,6100], conv:[320,402,388,460,520,610,690], kpi:[31200, 13.4, 27600000, 41]}
    };
    var baseLabels = ['월','화','수','목','금','토','일'];
    var period = 'today';
    var rows = [
      { name: '${esc(spec.items[0] ?? '첫 화면')}', ch: '검색', n: 320, conv: 14.2, status: '진행' },
      { name: '${esc(spec.items[1] ?? '두 번째 화면')}', ch: 'SNS', n: 214, conv: 11.8, status: '완료' },
      { name: '${esc(spec.items[2] ?? '결과 카드')}', ch: '지인 추천', n: 186, conv: 18.4, status: '진행' },
      { name: '${esc(spec.items[3] ?? '다시 쓰기')}', ch: '블로그', n: 142, conv: 9.6, status: '완료' },
      { name: '신규 유입', ch: '검색', n: 96, conv: 7.4, status: '진행' }
    ];
    var status = 'all';
    var q = '';

    function money(n){ return n.toLocaleString('ko-KR') + '원'; }
    function setKpi(){
      var k = data[period].kpi;
      document.getElementById('kpiVisit').textContent = k[0].toLocaleString('ko-KR');
      document.getElementById('kpiConv').textContent = k[1] + '%';
      document.getElementById('kpiRev').textContent = money(k[2]);
      document.getElementById('kpiRet').textContent = k[3] + '%';
      var ds = data[period].visit;
      var pct = Math.round((ds[6] - ds[5]) / Math.max(1, ds[5]) * 100);
      ['kpiVisitD','kpiConvD','kpiRevD','kpiRetD'].forEach(function(id){
        var el = document.getElementById(id);
        el.textContent = (pct >= 0 ? '+' : '') + pct + '%';
        el.classList.toggle('down', pct < 0);
      });
      document.getElementById('chartRange').textContent = period === 'today' ? '최근 7시간' : period === 'week' ? '최근 7일' : '최근 7주';
      drawChart();
    }
    function pathFor(arr, h, max){
      return arr.map(function(v, i){
        var x = (i / (arr.length - 1)) * 340;
        var y = h - (v / max) * (h - 16) - 8;
        return { x: x, y: y };
      });
    }
    function smooth(pts){
      var d = 'M ' + pts[0].x + ' ' + pts[0].y;
      for(var i = 1; i < pts.length; i++){
        var p0 = pts[i-1], p1 = pts[i];
        var cx = (p0.x + p1.x) / 2;
        d += ' C ' + cx + ' ' + p0.y + ', ' + cx + ' ' + p1.y + ', ' + p1.x + ' ' + p1.y;
      }
      return d;
    }
    function drawChart(){
      var svg = document.getElementById('lineChart');
      var a = data[period].visit, b = data[period].conv;
      var max = Math.max.apply(null, a) * 1.1;
      var pa = pathFor(a, 150, max), pb = pathFor(b, 150, max);
      var da = smooth(pa), db = smooth(pb);
      var area = da + ' L 340 150 L 0 150 Z';
      var html = '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--primary)" stop-opacity=".26"/><stop offset="1" stop-color="var(--primary)" stop-opacity="0"/></linearGradient></defs>';
      html += '<path d="' + area + '" fill="url(#ga)"/>';
      html += '<path d="' + db + '" fill="none" stroke="var(--primary2)" stroke-width="2.5" stroke-dasharray="5 4"/>';
      html += '<path d="' + da + '" fill="none" stroke="var(--primary)" stroke-width="3.5" stroke-linecap="round"/>';
      pa.forEach(function(p, i){ if(i === pa.length - 1) html += '<circle cx="' + p.x + '" cy="' + p.y + '" r="5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2.5"/>'; });
      svg.innerHTML = html;
    }
    function drawBars(){
      var items = [
        { name: '검색', v: 42 }, { name: 'SNS', v: 28 }, { name: '지인 추천', v: 18 }, { name: '직접 방문', v: 12 }
      ];
      document.getElementById('bars').innerHTML = items.map(function(it){
        return '<div class="bar-row"><div class="bl"><span>' + it.name + '</span><b>' + it.v + '%</b></div><div class="track"><span style="width:' + it.v + '%"></span></div></div>';
      }).join('');
    }
    function drawRows(){
      var body = document.getElementById('rows');
      var view = rows.filter(function(r){
        if(status !== 'all' && r.status !== status) return false;
        if(q && r.name.indexOf(q) < 0 && r.ch.indexOf(q) < 0) return false;
        return true;
      });
      if(!view.length){
        body.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:22px">해당하는 기록이 없어요.</td></tr>';
        return;
      }
      body.innerHTML = view.map(function(r){
        return '<tr><td><b>' + r.name + '</b></td><td>' + r.ch + '</td><td>' + r.n + '</td><td>' + r.conv + '%</td><td><span class="tag ' + (r.status === '완료' ? 'done' : '') + '">' + r.status + '</span></td></tr>';
      }).join('');
    }
    document.querySelectorAll('[data-period]').forEach(function(b){
      b.addEventListener('click', function(){
        period = b.getAttribute('data-period');
        document.querySelectorAll('[data-period]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        setKpi();
        window.toast('기간을 ' + b.textContent + '로 바꿨어요');
      });
    });
    document.querySelectorAll('[data-status]').forEach(function(b){
      b.addEventListener('click', function(){
        status = b.getAttribute('data-status');
        document.querySelectorAll('[data-status]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        drawRows();
      });
    });
    document.getElementById('search').addEventListener('input', function(e){ q = e.target.value.trim(); drawRows(); });
    document.getElementById('exportCsv').addEventListener('click', function(){
      var csv = '이름,채널,인원,전환율,상태\\n' + rows.map(function(r){ return [r.name, r.ch, r.n, r.conv + '%', r.status].join(','); }).join('\\n');
      try {
        var blob = new Blob(['\\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = '${esc(spec.brand)}-기록.csv';
        document.body.appendChild(a); a.click(); a.remove();
        window.toast('CSV 파일을 만들었어요');
      } catch(e){ window.toast('내려받기가 막혀 있어요. 화면 표를 복사해 주세요.'); }
    });
    setKpi(); drawBars(); drawRows();
  })();
  `;
}

/* ───────────── 가계부 ───────────── */
export function budgetBody(spec: AppSpec): string {
  return `
${topBar(spec, [{ label: '기록', href: '#budget' }, { label: '요약', href: '#sum' }])}
<main>
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 이번 달</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="sum" style="padding-top:4px"><div class="wrap grid g3">
    <div class="card sum"><span>이번 달 수입</span><b id="sumIn">0원</b></div>
    <div class="card sum"><span>이번 달 지출</span><b id="sumOut">0원</b></div>
    <div class="card sum sum--hi"><span>남은 돈</span><b id="sumLeft">0원</b></div>
  </div></section>
  <section class="section" id="budget" style="padding-top:4px"><div class="wrap grid g2 budget-grid">
    <div class="card add-card">
      <h3 style="font-size:15px;margin-bottom:12px">기록 추가</h3>
      <div class="seg" role="tablist">
        <button type="button" class="seg-btn on" data-type="out">지출</button>
        <button type="button" class="seg-btn" data-type="in">수입</button>
      </div>
      <div class="field"><label for="txDesc">내용</label><input class="input" id="txDesc" placeholder="예) 점심, 교통비" maxlength="40" /></div>
      <div class="field"><label for="txAmt">금액</label><input class="input" id="txAmt" inputmode="numeric" placeholder="0" /></div>
      <div class="field"><label for="txCat">분류</label>
        <select class="input" id="txCat"><option>식비</option><option>교통</option><option>생활</option><option>취미</option><option>저축</option><option>기타</option></select>
      </div>
      <p class="err" id="txErr"></p>
      <button class="btn" id="txAdd" type="button" style="width:100%">기록하기</button>
    </div>
    <div class="card list-card">
      <div class="sec-head" style="margin-bottom:8px"><h3 style="font-size:15px">이번 달 기록</h3><button class="btn-ghost btn-sm" id="txClear" type="button">전체 지우기</button></div>
      <ul id="txList"></ul>
      <div class="cat-bars" id="catBars"></div>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

export const budgetCss = `
  .sum{padding:16px}
  .sum span{font-size:12px;color:var(--muted);font-weight:700}
  .sum b{display:block;font-size:clamp(19px,3.6vw,26px);letter-spacing:-.04em;margin-top:5px}
  .sum--hi{background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary);border:0}
  .sum--hi span{color:color-mix(in srgb,var(--on-primary) 78%, transparent)}
  .budget-grid{grid-template-columns:1fr 1fr;align-items:start}
  .add-card,.list-card{padding:18px}
  .seg{display:inline-flex;background:var(--soft);border-radius:999px;padding:3px;margin-bottom:12px}
  .seg-btn{padding:7px 16px;border-radius:999px;font-size:12.5px;font-weight:800;color:var(--muted)}
  .seg-btn.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 5px rgba(0,0,0,.07)}
  .list-card ul li{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px dashed var(--line);font-size:13px}
  .list-card ul li:last-child{border-bottom:0}
  .tx-cat{font-size:10.5px;padding:3px 7px;border-radius:7px;background:var(--soft);color:var(--primary);font-weight:800;flex:none}
  .tx-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tx-amt{font-weight:800;font-variant-numeric:tabular-nums}
  .tx-amt.in{color:#2E9C77}
  .tx-del{color:var(--muted);padding:2px 4px}
  .cat-bars{margin-top:14px;display:flex;flex-direction:column;gap:9px}
  .cat-row{font-size:11.5px}
  .cat-row .cl{display:flex;justify-content:space-between;color:var(--muted);margin-bottom:4px}
  .cat-row .ct{height:7px;border-radius:99px;background:var(--soft);overflow:hidden}
  .cat-row .ct span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2))}
  .empty-line{padding:20px 0;text-align:center;color:var(--muted);font-size:12.5px}
  @media (max-width:860px){ .budget-grid{grid-template-columns:1fr} .grid.g3{grid-template-columns:1fr} }
`;

export function budgetScript(spec: AppSpec): string {
  return `
  (function(){
    var key = '${spec.brand}-budget';
    var list = [];
    try { list = JSON.parse(window.__store.get(key) || '[]') || []; } catch(e){ list = []; }
    if(!list.length){
      list = [
        { id: 1, desc: '${esc(spec.items[0] ?? '점심')}', amt: 12000, type: 'out', cat: '식비' },
        { id: 2, desc: '${esc(spec.items[1] ?? '교통비')}', amt: 5400, type: 'out', cat: '교통' },
        { id: 3, desc: '용돈', amt: 300000, type: 'in', cat: '기타' }
      ];
    }
    var type = 'out';
    function money(n){ return n.toLocaleString('ko-KR') + '원'; }
    function save(){ window.__store.set(key, JSON.stringify(list)); }
    function render(){
      var inSum = 0, outSum = 0;
      list.forEach(function(t){ if(t.type === 'in') inSum += t.amt; else outSum += t.amt; });
      document.getElementById('sumIn').textContent = money(inSum);
      document.getElementById('sumOut').textContent = money(outSum);
      document.getElementById('sumLeft').textContent = money(inSum - outSum);
      var ul = document.getElementById('txList');
      if(!list.length){ ul.innerHTML = '<li class="empty-line">기록이 없어요. 첫 지출을 적어보세요.</li>'; }
      else {
        ul.innerHTML = '';
        list.slice(0, 12).forEach(function(t){
          var li = document.createElement('li');
          var amt = document.createElement('span');
          amt.className = 'tx-amt ' + (t.type === 'in' ? 'in' : '');
          amt.textContent = (t.type === 'in' ? '+' : '-') + money(t.amt);
          li.innerHTML = '<span class="tx-cat"></span><span class="tx-name"></span>';
          li.querySelector('.tx-cat').textContent = t.type === 'in' ? '수입' : t.cat;
          li.querySelector('.tx-name').textContent = t.desc;
          li.appendChild(amt);
          var del = document.createElement('button');
          del.type = 'button'; del.className = 'tx-del'; del.textContent = '✕'; del.setAttribute('aria-label', '삭제');
          del.addEventListener('click', function(){ list = list.filter(function(x){ return x.id !== t.id; }); save(); render(); });
          li.appendChild(del);
          ul.appendChild(li);
        });
      }
      var cats = {};
      list.forEach(function(t){ if(t.type === 'out') cats[t.cat] = (cats[t.cat] || 0) + t.amt; });
      var max = Math.max.apply(null, [1].concat(Object.keys(cats).map(function(k){ return cats[k]; })));
      document.getElementById('catBars').innerHTML = Object.keys(cats).map(function(k){
        return '<div class="cat-row"><div class="cl"><span>' + k + '</span><b>' + money(cats[k]) + '</b></div><div class="ct"><span style="width:' + Math.round(cats[k] / max * 100) + '%"></span></div></div>';
      }).join('') || '';
    }
    document.querySelectorAll('[data-type]').forEach(function(b){
      b.addEventListener('click', function(){
        type = b.getAttribute('data-type');
        document.querySelectorAll('[data-type]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
      });
    });
    document.getElementById('txAdd').addEventListener('click', function(){
      var desc = document.getElementById('txDesc');
      var amt = document.getElementById('txAmt');
      var err = document.getElementById('txErr');
      var n = Number(amt.value.replace(/[^0-9]/g, ''));
      if(!desc.value.trim()){ err.textContent = '내용을 적어주세요.'; desc.focus(); return; }
      if(!n){ err.textContent = '금액을 숫자로 적어주세요.'; amt.focus(); return; }
      err.textContent = '';
      list.unshift({ id: Date.now(), desc: desc.value.trim(), amt: n, type: type, cat: document.getElementById('txCat').value });
      desc.value = ''; amt.value = '';
      save(); render();
      window.toast('기록을 저장했어요');
    });
    document.getElementById('txClear').addEventListener('click', function(){
      if(!list.length) return window.toast('지울 기록이 없어요');
      list = []; save(); render(); window.toast('기록을 지웠어요');
    });
    render();
  })();
  `;
}

/* ───────────── 미니 쇼핑몰 ───────────── */
export function shopBody(spec: AppSpec): string {
  const products = productList(spec);
  return `
${topBar(spec, [{ label: '상품', href: '#shop' }])}
<main>
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <span class="pill">${esc(spec.audience)} · 셀렉션</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${esc(spec.title)}</h1>
    <p class="lead">${esc(spec.tagline)}</p>
  </div></section>
  <section class="section" id="shop" style="padding-top:4px"><div class="wrap">
    <div class="sec-head">
      <div class="tabs"><button type="button" class="tab on" data-sort="pick">추천순</button><button type="button" class="tab" data-sort="low">낮은 가격</button><button type="button" class="tab" data-sort="high">높은 가격</button></div>
      <button class="btn btn-ghost btn-sm" id="openCart" type="button">장바구니 <b id="cartCount" style="color:var(--primary)">0</b></button>
    </div>
    <div class="grid g3 shop-grid" id="productGrid">
      ${products
        .map(
          (p, i) => `<div class="card product" data-price="${p.price}" data-index="${i}">
        <div class="thumb" style="background:${p.tint}">${p.emoji}</div>
        <b>${esc(p.name)}</b>
        <span class="muted">${esc(p.desc)}</span>
        <div class="p-bottom"><strong>${p.price.toLocaleString('ko-KR')}원</strong><button class="btn btn-sm" type="button" data-add="${i}">담기</button></div>
      </div>`,
        )
        .join('')}
    </div>
  </div></section>
</main>

<aside class="cart" id="cartPanel" aria-label="장바구니">
  <div class="cart-head"><b>장바구니</b><button class="icon-x" id="closeCart" type="button" aria-label="닫기">✕</button></div>
  <ul id="cartItems"></ul>
  <div class="cart-total"><span>합계</span><b id="cartTotal">0원</b></div>
  <button class="btn" id="checkout" type="button" style="width:100%">주문하기</button>
  <p class="muted" style="font-size:11px;margin-top:8px;text-align:center">지금은 데모 주문입니다. 결제는 이루어지지 않아요.</p>
</aside>
<div class="cart-backdrop" id="cartBackdrop"></div>

<div class="modal" id="orderModal" role="dialog" aria-modal="true" aria-label="주문">
  <div class="card">
    <h3>주문 확인</h3>
    <p>받는 분 이름과 연락처를 적어주세요. (데모)</p>
    <div class="field" style="margin-top:14px"><label for="orderName">이름</label><input class="input" id="orderName" placeholder="홍길동" /></div>
    <div class="field"><label for="orderPhone">연락처</label><input class="input" id="orderPhone" placeholder="010-0000-0000" /></div>
    <p class="err" id="orderErr"></p>
    <div class="modal-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button><button class="btn" id="orderDone" type="button">주문 넣기</button></div>
  </div>
</div>
<footer class="foot"><div class="wrap">© 2026 ${esc(spec.brand)} · ${esc(spec.title)}</div></footer>
`;
}

interface Product {
  name: string;
  desc: string;
  price: number;
  emoji: string;
  tint: string;
}

function productList(spec: AppSpec): Product[] {
  const base = spec.items.length ? spec.items : ['첫 상품'];
  const emoji = ['🧺', '🕯️', '☕', '🧴', '📓', '🌿'];
  const tints = ['#FDF1E6', '#F1EEFF', '#E9F7F0', '#EAF4FF', '#FFF0EB', '#F7F4EC'];
  const descs = ['가볍게 시작하는 기본', '매일 쓰는 손잡이', '선물하기 좋은 구성', '집에서 쓰는 사이즈', '들고 다니기 편한', '한 번 쓰면 계속'];
  return Array.from({ length: 6 }).map((_, i) => ({
    name: `${base[i % base.length]} ${['미니', '데일리', '세트', '에디션', '베이직', '플러스'][i]}`.slice(0, 34),
    desc: descs[i],
    price: [8900, 12900, 15900, 9900, 22900, 6900][i],
    emoji: emoji[i],
    tint: tints[i],
  }));
}

export const shopCss = `
  .shop-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .product{padding:12px;display:flex;flex-direction:column;gap:6px}
  .product .thumb{height:108px;border-radius:16px;display:grid;place-items:center;font-size:38px;margin-bottom:6px}
  .product b{font-size:14px;line-height:1.35}
  .product .muted{font-size:11.5px}
  .p-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:8px}
  .p-bottom strong{font-size:14.5px;letter-spacing:-.03em}
  .cart{position:fixed;top:0;right:0;bottom:0;width:min(340px,90vw);background:var(--surface);z-index:60;padding:20px;display:flex;flex-direction:column;gap:10px;transform:translateX(105%);transition:transform .3s cubic-bezier(.2,.8,.2,1);box-shadow:-20px 0 50px -30px rgba(0,0,0,.4)}
  .cart.open{transform:none}
  .cart-head{display:flex;align-items:center;justify-content:space-between;font-size:16px}
  .icon-x{font-size:16px;color:var(--muted);padding:4px}
  .cart ul{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
  .cart li{display:flex;align-items:center;gap:8px;font-size:13px;padding:9px 0;border-bottom:1px dashed var(--line)}
  .cart li .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .qty{display:flex;align-items:center;gap:6px}
  .qty button{width:24px;height:24px;border-radius:8px;background:var(--soft);font-size:13px;font-weight:800;color:var(--primary)}
  .cart-total{display:flex;justify-content:space-between;font-size:14px;padding-top:10px;border-top:1px solid var(--line)}
  .cart-total b{font-size:18px}
  .cart-backdrop{position:fixed;inset:0;background:rgba(20,16,12,.32);z-index:55;opacity:0;pointer-events:none;transition:.25s}
  .cart-backdrop.show{opacity:1;pointer-events:auto}
  .empty-line{padding:20px 0;text-align:center;color:var(--muted);font-size:12.5px}
  @media (max-width:860px){ .shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))} }
`;

export function shopScript(spec: AppSpec): string {
  const products = productList(spec);
  return `
  (function(){
    var products = ${JSON.stringify(products)};
    var cart = {};
    var panel = document.getElementById('cartPanel');
    var backdrop = document.getElementById('cartBackdrop');
    function money(n){ return n.toLocaleString('ko-KR') + '원'; }
    function openCart(open){
      panel.classList.toggle('open', open);
      backdrop.classList.toggle('show', open);
    }
    function renderCart(){
      var ul = document.getElementById('cartItems');
      var keys = Object.keys(cart).filter(function(k){ return cart[k] > 0; });
      var count = 0, total = 0;
      ul.innerHTML = '';
      if(!keys.length){ ul.innerHTML = '<li class="empty-line">아직 담은 상품이 없어요.</li>'; }
      keys.forEach(function(k){
        var p = products[Number(k)];
        var q = cart[k];
        count += q; total += p.price * q;
        var li = document.createElement('li');
        li.innerHTML = '<span class="nm"></span><span class="qty"><button type="button" data-dec="' + k + '">−</button><b>' + q + '</b><button type="button" data-inc="' + k + '">+</button></span>';
        li.querySelector('.nm').textContent = p.name;
        ul.appendChild(li);
      });
      document.getElementById('cartCount').textContent = count;
      document.getElementById('cartTotal').textContent = money(total);
      ul.querySelectorAll('[data-inc]').forEach(function(b){ b.addEventListener('click', function(){ var k = b.getAttribute('data-inc'); cart[k]++; renderCart(); }); });
      ul.querySelectorAll('[data-dec]').forEach(function(b){ b.addEventListener('click', function(){ var k = b.getAttribute('data-dec'); cart[k]--; if(cart[k] <= 0) delete cart[k]; renderCart(); }); });
    }
    document.querySelectorAll('[data-add]').forEach(function(b){
      b.addEventListener('click', function(){
        var k = b.getAttribute('data-add');
        cart[k] = (cart[k] || 0) + 1;
        renderCart();
        window.toast(products[Number(k)].name + '을 담았어요');
      });
    });
    document.getElementById('openCart').addEventListener('click', function(){ openCart(true); });
    document.getElementById('closeCart').addEventListener('click', function(){ openCart(false); });
    backdrop.addEventListener('click', function(){ openCart(false); });
    document.getElementById('checkout').addEventListener('click', function(){
      if(!Object.keys(cart).length) return window.toast('장바구니가 비어 있어요');
      document.getElementById('orderModal').classList.add('open');
    });
    document.getElementById('orderDone').addEventListener('click', function(){
      var name = document.getElementById('orderName').value.trim();
      var phone = document.getElementById('orderPhone').value.trim();
      var err = document.getElementById('orderErr');
      if(name.length < 2){ err.textContent = '이름을 적어주세요.'; return; }
      if(!/^[0-9-]{9,}$/.test(phone)){ err.textContent = '연락처를 확인해 주세요.'; return; }
      err.textContent = '';
      document.getElementById('orderModal').classList.remove('open');
      cart = {}; renderCart(); openCart(false);
      window.toast('주문이 접수됐어요 (데모)');
    });
    document.querySelectorAll('[data-sort]').forEach(function(b){
      b.addEventListener('click', function(){
        document.querySelectorAll('[data-sort]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        var mode = b.getAttribute('data-sort');
        var grid = document.getElementById('productGrid');
        var cards = Array.prototype.slice.call(grid.querySelectorAll('.product'));
        cards.sort(function(a,b){
          if(mode === 'low') return Number(a.getAttribute('data-price')) - Number(b.getAttribute('data-price'));
          if(mode === 'high') return Number(b.getAttribute('data-price')) - Number(a.getAttribute('data-price'));
          return Number(a.getAttribute('data-index')) - Number(b.getAttribute('data-index'));
        });
        cards.forEach(function(c){ grid.appendChild(c); });
        window.toast(mode === 'low' ? '낮은 가격순으로 정렬했어요' : mode === 'high' ? '높은 가격순으로 정렬했어요' : '추천순으로 정렬했어요');
      });
    });
    renderCart();
  })();
  `;
}

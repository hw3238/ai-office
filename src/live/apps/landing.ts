import { esc, topBar } from '../html';
import type { AppSpec } from '../types';

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

function stats(spec: AppSpec): Stat[] {
  return [
    { value: 3, suffix: '분', label: '첫 결과물까지' },
    { value: 1200, suffix: '명', label: `${spec.audience} 사용자` },
    { value: 96, suffix: '%', label: '다시 쓰겠다는 응답' },
  ];
}

export function landingBody(spec: AppSpec): string {
  const items = spec.items.slice(0, 4);
  const icons = ['✨', '🕒', '📱', '💛'];
  const steps = [
    { n: '01', t: '주제만 적으면 끝', d: '무엇을 만들고 싶은지 한 줄로 적으면 팀이 회의를 열어 구조를 잡습니다.' },
    { n: '02', t: '화면이 그 자리에서 완성', d: '설명만 하는 대신 실제로 눌러볼 수 있는 화면을 바로 만들어 보여 줍니다.' },
    { n: '03', t: '필요한 것만 남기기', d: '두 번 눌러 쓰는 기능만 남기고, 나머지는 다음 버전으로 넘깁니다.' },
  ];
  const plans = [
    { name: '무료', monthly: 0, yearly: 0, desc: '첫 결과물을 확인할 때', feats: ['기본 화면 1개', '결과물 다운로드', '워터마크 없음'], hi: false },
    { name: '스탠다드', monthly: 9900, yearly: 7900, desc: '매주 하나씩 만드는 분', feats: ['무제한 결과물', '코드 복사·수정', '수정 요청 3회'], hi: true },
    { name: '팀', monthly: 19900, yearly: 15900, desc: '동료와 같이 쓰는 분', feats: ['팀 작업 공간', '버전 기록', '우선 지원'], hi: false },
  ];
  const withPricing = spec.features.includes('pricing');
  const withSignup = spec.features.includes('signup');
  const withFaq = spec.features.includes('faq');

  return `
${topBar(spec, [
    { label: '기능', href: '#features' },
    { label: '사용법', href: '#steps' },
    ...(withPricing ? [{ label: '가격', href: '#pricing' }] : []),
  ])}

<main>
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <span class="pill">${esc(spec.audience)} · ${esc(spec.brand)}</span>
      <h1 id="appTitle">${esc(spec.title.split(' ').slice(0, -2).join(' '))} <em>${esc(spec.title.split(' ').slice(-2).join(' '))}</em></h1>
      <p class="lead">${esc(spec.tagline)}</p>
      <div class="cta-row">
        <button class="btn" id="heroCta" type="button" data-scroll="${withSignup ? 'start' : 'features'}">무료로 시작하기 →</button>
        <button class="btn btn-ghost" id="demoBtn" type="button">30초 데모 보기</button>
      </div>
      <p class="muted" style="font-size:12px;margin-top:12px">카드 등록 없이 시작 · 모바일에서도 그대로</p>
    </div>
    <div class="hero-art card" aria-hidden="true">
      <div class="art-bar"><i></i><i></i><i></i><span>${esc(spec.brand)}</span></div>
      <div class="art-body">
        <div class="art-line w70"></div>
        <div class="art-line w45"></div>
        <div class="art-cards">
          <div class="art-mini"><b>3분</b><span>첫 결과물</span></div>
          <div class="art-mini art-mini--hi"><b>1,200</b><span>이번 주 사용</span></div>
        </div>
        <div class="art-chart">
          <svg viewBox="0 0 240 80" preserveAspectRatio="none"><path d="M0 62 C30 52 44 66 70 48 C96 30 112 44 140 26 C168 10 196 22 240 8" fill="none" stroke="var(--primary)" stroke-width="4" stroke-linecap="round"/></svg>
        </div>
        <div class="art-row"><span class="dot"></span><span class="art-line w60" style="margin:0"></span><b class="art-chip">완성</b></div>
      </div>
    </div>
  </div></section>

  <section class="section" id="stats"><div class="wrap">
    <div class="grid g3">
      ${stats(spec)
        .map(
          (s) => `<div class="stat card"><b data-count="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</b><span>${esc(s.label)}</span></div>`,
        )
        .join('')}
    </div>
  </div></section>

  <section class="section" id="features"><div class="wrap">
    <div class="sec-head">
      <div><div class="eyebrow">기능</div><h2 class="h2">설명 대신, 바로 되는 것만</h2></div>
      <button class="btn btn-ghost btn-sm" id="shareBtn" type="button">공유하기</button>
    </div>
    <div class="grid g2">
      ${items
        .map(
          (it, i) => `<div class="feature" data-reveal>
        <div class="ico">${icons[i % icons.length]}</div>
        <b>${esc(it)}</b>
        <p>${esc(
          i === 0
            ? '처음 온 사람이 설명을 읽지 않아도 첫 화면에서 바로 결과를 볼 수 있게 설계했습니다.'
            : i === 1
              ? '기다리는 시간을 줄이고, 필요한 순간에만 알려줍니다.'
              : i === 2
                ? '손가락 하나로 끝나는 흐름이라 이동 중에도 쓸 수 있습니다.'
                : '쓰던 사람이 다음에 무엇을 할지 고민하지 않게 만들었습니다.',
        )}</p>
        <span class="pill" style="margin-top:12px">${esc(spec.audience)} 추천</span>
      </div>`,
        )
        .join('')}
    </div>
  </div></section>

  <section class="section" id="steps"><div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">사용법</div><h2 class="h2">3단계면 충분합니다</h2></div></div>
    <div class="grid g3">
      ${steps
        .map(
          (s) => `<div class="step card"><b>${s.n}</b><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`,
        )
        .join('')}
    </div>
  </div></section>

  ${
    withPricing
      ? `<section class="section" id="pricing"><div class="wrap">
    <div class="sec-head">
      <div><div class="eyebrow">가격</div><h2 class="h2">필요할 때만 결제</h2></div>
      <button class="switch" id="planToggle" type="button" aria-pressed="false"><span class="on">월간</span><span>연간 -20%</span></button>
    </div>
    <div class="grid g3">
      ${plans
        .map(
          (p, i) => `<div class="plan card ${p.hi ? 'plan--hi' : ''}">
        ${p.hi ? '<span class="plan-tag">가장 많이 선택</span>' : ''}
        <b class="plan-name">${p.name}</b>
        <div class="plan-price"><strong id="plan${i}Price">${p.monthly === 0 ? '0' : p.monthly.toLocaleString('ko-KR')}</strong><span>원 / 월</span></div>
        <p class="muted" style="font-size:12.5px">${esc(p.desc)}</p>
        <ul class="plan-feats">${p.feats.map((f) => `<li>✓ ${esc(f)}</li>`).join('')}</ul>
        <button class="btn ${p.hi ? '' : 'btn-ghost'}" type="button" data-plan="${p.name}">${p.hi ? '시작하기' : '선택하기'}</button>
      </div>`,
        )
        .join('')}
    </div>
  </div></section>`
      : ''
  }

  <section class="section" id="proof"><div class="wrap card quote">
    <p>“${esc(spec.audience)} 기준으로 화면을 다시 짜고 나서, 첫 주에 40명이 끝까지 썼어요. 기능을 더 넣지 않은 게 제일 잘한 일이었습니다.”</p>
    <div class="quote-by"><span class="ava">✦</span><div><b>${esc(spec.brand)} 초기 사용자</b><span class="muted">3주 사용 후기</span></div></div>
  </div></section>

  ${
    withSignup
      ? `<section class="section" id="start"><div class="wrap start-card card">
    <div>
      <div class="eyebrow">시작하기</div>
      <h2 class="h2">오늘 쓸 수 있는 상태로 시작하세요</h2>
      <p class="lead" style="margin-top:10px">이름과 이메일만 있으면 됩니다. 결제 정보는 필요하지 않아요.</p>
      <ul class="check-list">
        <li>✓ 첫 결과물까지 3분</li>
        <li>✓ 카드 등록 없음</li>
        <li>✓ 언제든 삭제 가능</li>
      </ul>
    </div>
    <form id="signupForm" novalidate>
      <div class="field"><label for="suName">이름</label><input class="input" id="suName" placeholder="홍길동" autocomplete="name" /></div>
      <div class="field"><label for="suEmail">이메일</label><input class="input" id="suEmail" type="email" placeholder="hello@example.com" autocomplete="email" /></div>
      <label class="agree"><input type="checkbox" id="suAgree" /> 안내 메일 수신에 동의합니다 (선택)</label>
      <p class="err" id="suErr" role="alert"></p>
      <button class="btn" id="suSubmit" type="submit" style="width:100%">무료로 시작하기</button>
      <div id="suDone" class="done" hidden>
        <b>신청이 완료됐어요 🎉</b>
        <p id="suDoneText" class="muted"></p>
      </div>
    </form>
  </div></section>`
      : ''
  }

  ${
    withFaq
      ? `<section class="section" id="faq"><div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">자주 묻는 질문</div><h2 class="h2">궁금한 것만 짧게</h2></div></div>
    <div class="faq">
      <details><summary>정말 무료로 쓸 수 있나요?</summary><p>무료 플랜으로 화면 1개를 끝까지 만들 수 있습니다. 결제는 두 번째 결과물부터 필요해요.</p></details>
      <details><summary>휴대폰에서도 되나요?</summary><p>네. 이 화면은 휴대폰 기준으로 먼저 만들고, 넓은 화면에서는 여백만 늘어납니다.</p></details>
      <details><summary>만든 결과물은 어디에 저장되나요?</summary><p>지금 보고 있는 화면이 결과물 그 자체입니다. 파일로 내려받아 어디서든 열 수 있어요.</p></details>
    </div>
  </div></section>`
      : ''
  }
</main>

<footer class="foot"><div class="wrap" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;width:100%">
  <span>© 2026 ${esc(spec.brand)}. ${esc(spec.audience)}를 위해 만들었습니다.</span>
  <span>${esc(spec.title)}</span>
</div></footer>

<div class="modal" id="demoModal" role="dialog" aria-modal="true" aria-label="데모 보기">
  <div class="card">
    <h3>30초 데모</h3>
    <p>지금 화면이 실제 결과물입니다. 위의 버튼을 눌러 시작해 보세요. 결제·회원가입 없이 바로 조작할 수 있습니다.</p>
    <div class="modal-actions">
      <button class="btn" type="button" data-close>해보기</button>
    </div>
  </div>
</div>
`;
}

export function landingScript(): string {
  const monthly = [0, 9900, 19900];
  const yearly = [0, 7900, 15900];
  return `
  (function(){
    var counters = document.querySelectorAll('[data-count]');
    function animate(el){
      var target = Number(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var start = performance.now();
      var dur = 900;
      function tick(now){
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('ko-KR') + suffix;
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if('IntersectionObserver' in window){
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ animate(e.target); io.unobserve(e.target); } });
      }, {threshold:.4});
      counters.forEach(function(c){ io.observe(c); });
    } else { counters.forEach(animate); }

    var demo = document.getElementById('demoBtn');
    if(demo) demo.addEventListener('click', function(){
      var m = document.getElementById('demoModal');
      if(m) m.classList.add('open');
    });

    var yearMode = false;
    var toggle = document.getElementById('planToggle');
    var prices = ${JSON.stringify(monthly)};
    var yearlyPrices = ${JSON.stringify(yearly)};
    if(toggle){
      toggle.addEventListener('click', function(){
        yearMode = !yearMode;
        toggle.classList.toggle('year', yearMode);
        toggle.setAttribute('aria-pressed', yearMode ? 'true' : 'false');
        for(var i=0;i<3;i++){
          var el = document.getElementById('plan' + i + 'Price');
          if(el) el.textContent = (yearMode ? yearlyPrices[i] : prices[i]).toLocaleString('ko-KR');
        }
        window.toast(yearMode ? '연간 결제로 20% 할인했어요' : '월간 결제로 바꿨어요');
      });
    }
    document.querySelectorAll('[data-plan]').forEach(function(b){
      b.addEventListener('click', function(){
        window.toast(b.getAttribute('data-plan') + ' 플랜을 선택했어요. 지금은 데모예요.');
      });
    });

    var form = document.getElementById('signupForm');
    if(form){
      form.addEventListener('submit', function(ev){
        ev.preventDefault();
        var name = document.getElementById('suName');
        var email = document.getElementById('suEmail');
        var err = document.getElementById('suErr');
        var okEmail = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email.value.trim());
        if(name.value.trim().length < 2){ err.textContent = '이름을 두 글자 이상 적어주세요.'; name.focus(); return; }
        if(!okEmail){ err.textContent = '이메일 형식을 확인해 주세요.'; email.focus(); return; }
        err.textContent = '';
        var done = document.getElementById('suDone');
        var text = document.getElementById('suDoneText');
        if(text) text.textContent = name.value.trim() + '님, ' + email.value.trim() + '로 시작 안내를 보냈어요. (데모)';
        if(done) done.hidden = false;
        form.querySelector('#suSubmit').textContent = '신청 완료 ✓';
        form.querySelector('#suSubmit').disabled = true;
        window.__store.set('signup', email.value.trim());
        window.toast('신청이 완료됐어요');
      });
    }

    var heroCta = document.getElementById('heroCta');
    if(heroCta) heroCta.addEventListener('click', function(){
      var target = document.getElementById(heroCta.getAttribute('data-scroll') || 'features');
      if(target) target.scrollIntoView({behavior:'smooth'});
    });
  })();
  `;
}

export const landingCss = `
  .hero-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:34px;align-items:center}
  .hero-art{padding:16px;border-radius:26px;transform:rotate(-1.2deg)}
  .art-bar{display:flex;gap:5px;align-items:center;margin-bottom:14px}
  .art-bar i{width:8px;height:8px;border-radius:50%;background:var(--line)}
  .art-bar span{margin-left:6px;font-size:11px;font-weight:800;color:var(--muted)}
  .art-body{padding:6px 8px 12px}
  .art-line{height:9px;border-radius:6px;background:var(--line);margin-bottom:9px}
  .w70{width:70%}.w45{width:45%}.w60{width:60%}
  .art-cards{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:14px 0}
  .art-mini{background:var(--soft);border-radius:14px;padding:12px}
  .art-mini b{display:block;font-size:20px}
  .art-mini span{font-size:10.5px;color:var(--muted)}
  .art-mini--hi{background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary)}
  .art-mini--hi span{color:color-mix(in srgb,var(--on-primary) 78%, transparent)}
  .art-chart{background:var(--bg);border-radius:14px;padding:10px;height:88px}
  .art-chart svg{width:100%;height:100%}
  .art-row{display:flex;align-items:center;gap:8px;margin-top:12px}
  .art-row .dot{width:9px;height:9px;border-radius:50%;background:var(--primary)}
  .art-chip{margin-left:auto;font-size:10.5px;padding:4px 8px;border-radius:8px;background:var(--soft);color:var(--primary)}
  .stat{padding:18px;text-align:left}
  .stat b{font-size:clamp(24px,4.4vw,34px);letter-spacing:-.05em;display:block}
  .stat span{font-size:12.5px;color:var(--muted)}
  .step{padding:20px}
  .step b{font-size:11px;color:var(--primary);letter-spacing:.1em}
  .step h3{font-size:16px;margin:8px 0 6px}
  .step p{font-size:12.5px;color:var(--muted);line-height:1.6}
  .plan{padding:20px;position:relative;display:flex;flex-direction:column;gap:4px}
  .plan--hi{border:2px solid var(--primary)}
  .plan-tag{position:absolute;top:-11px;left:18px;background:var(--primary);color:var(--on-primary);font-size:10.5px;font-weight:800;padding:4px 9px;border-radius:999px}
  .plan-name{font-size:14px}
  .plan-price{display:flex;align-items:baseline;gap:4px;margin-top:6px}
  .plan-price strong{font-size:29px;letter-spacing:-.05em}
  .plan-price span{font-size:11.5px;color:var(--muted)}
  .plan-feats{margin:12px 0 16px;display:flex;flex-direction:column;gap:6px;font-size:12.5px;color:var(--muted)}
  .plan .btn{margin-top:auto}
  .switch{display:inline-flex;background:var(--soft);border-radius:999px;padding:4px;font-size:12px;font-weight:800;gap:2px}
  .switch span{padding:6px 11px;border-radius:999px;color:var(--muted)}
  .switch .on,.switch.year span:last-child{background:var(--surface);color:var(--ink);box-shadow:0 2px 6px rgba(0,0,0,.06)}
  .switch.year .on{background:transparent;color:var(--muted);box-shadow:none}
  .quote{padding:26px}
  .quote p{font-size:16px;line-height:1.7;font-weight:600}
  .quote-by{display:flex;align-items:center;gap:10px;margin-top:16px}
  .quote-by .ava{width:36px;height:36px;border-radius:50%;background:var(--soft);color:var(--primary);display:grid;place-items:center;font-weight:900}
  .quote-by b{display:block;font-size:13px}
  .quote-by span{font-size:11.5px}
  .start-card{padding:26px;display:grid;grid-template-columns:1fr .92fr;gap:26px;align-items:center}
  .check-list{margin-top:14px;display:flex;flex-direction:column;gap:7px;font-size:13px;color:var(--muted)}
  .agree{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted);margin:2px 0 8px}
  .done{margin-top:14px;padding:14px;border-radius:14px;background:var(--soft);font-size:13px}
  .done b{display:block;margin-bottom:5px}
  .faq details{padding:16px 18px;border-radius:16px;background:var(--surface);border:1px solid var(--line);margin-bottom:8px}
  .faq summary{font-weight:800;font-size:14px;cursor:pointer}
  .faq p{font-size:13px;color:var(--muted);line-height:1.65;margin-top:9px}
  [data-reveal]{animation:fadeIn .5s ease both}
  @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @media (max-width:860px){ .hero-grid{grid-template-columns:1fr} .hero-art{transform:none} .start-card{grid-template-columns:1fr} }
`;

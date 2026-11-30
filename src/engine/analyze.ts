import type { Analysis, Domain, GoalKey } from '../types';

export interface AudienceInfo {
  label: string;
  insight: string;
  channel: string;
  keys: string[];
}

export const AUDIENCES: AudienceInfo[] = [
  {
    label: '2030 직장인',
    insight: '퇴근 후 20분 안에 끝나는 선택지만 실행하고, 광고 같은 설명은 0.5초 만에 걸러냅니다.',
    channel: '인스타 릴스·스레드·직장인 커뮤니티',
    keys: ['2030', '직장인', '회사원', '사회초년생'],
  },
  {
    label: '10대',
    insight: '친구가 쓰는 것을 먼저 확인하고, 재미없으면 3초 안에 넘깁니다.',
    channel: '틱톡·인스타·친구 추천',
    keys: ['10대', '중학생', '고등학생', '학생', 'Z세대'],
  },
  {
    label: '20대 대학생',
    insight: '가격보다 "지금 바로 써먹을 수 있음"에 지갑을 열고, 후기 캡처를 오래 봅니다.',
    channel: '에브리타임·인스타·유튜브',
    keys: ['20대', '대학생', '취준생', '청년'],
  },
  {
    label: '주부·가정 고객',
    insight: '시간을 아껴주는 것에 돈을 쓰고, 실사용 후기와 반품 정책을 꼼꼼히 확인합니다.',
    channel: '맘카페·네이버 검색·지인 추천',
    keys: ['주부', '엄마', '맘', '가정'],
  },
  {
    label: '40~50대 실사용자',
    insight: '새로운 방식보다 익숙한 흐름 안에서의 개선을 선호하고, 전화·문자 응대를 신뢰합니다.',
    channel: '네이버 블로그·유튜브·지인',
    keys: ['40대', '50대', '중년', '시니어', '장년'],
  },
  {
    label: '1인 창업자·소상공인',
    insight: '혼자 다 해야 하므로 "대신 해주는 도구"와 바로 쓸 수 있는 템플릿에 반응합니다.',
    channel: '블로그·오픈채팅·크몽',
    keys: ['창업', '자영업', '소상공인', '1인', '사장'],
  },
  {
    label: '초보 입문자',
    insight: '용어보다 순서를 원하고, 첫 결과물을 빨리 만들어 보여주는 안내에 따라옵니다.',
    channel: '검색·커뮤니티·유튜브 입문 영상',
    keys: ['초보', '입문', '처음', '왕초보'],
  },
  {
    label: '군 복무 중 사용자',
    insight: '휴대폰과 짧은 휴식 시간 안에 끝나야 하고, 복귀 후에도 이어 쓸 수 있어야 합니다.',
    channel: '유튜브·커뮤니티·지인 추천',
    keys: ['군인', '병사', '군대', '복무'],
  },
];

export const DEFAULT_AUDIENCE = {
  label: '타깃 고객',
  insight: '설명보다 "내 상황"을 먼저 확인하고, 첫 결과물을 본 뒤에 마음을 정합니다.',
  channel: '검색·SNS·지인 추천',
};

const DOMAIN_KEYS: { domain: Domain; words: string[] }[] = [
  { domain: 'app', words: ['앱', '서비스', '플랫폼', '구독', '미니앱', '웹앱', 'saas', '툴', '대시보드', '스캐너'] },
  { domain: 'content', words: ['스레드', '인스타', '틱톡', '블로그', '유튜브', '바이럴', '릴스', '숏폼', '카드뉴스', '콘텐츠', 'sns', '채널'] },
  { domain: 'commerce', words: ['쇼핑몰', '스마트스토어', '상품', '쿠팡', '판매', '커머스', '구매', '배송', '옷', '리셀'] },
  { domain: 'education', words: ['전자책', '강의', '클래스', '교육', '수업', '크몽', '학습', '공부', 'ebook', '코칭'] },
  { domain: 'finance', words: ['코인', '주식', '투자', '자동매매', '거래소', '시그널', '선물', 'fx', '비트겟', '트레이딩'] },
  { domain: 'offline', words: ['카페', '식당', '매장', '팝업', '예약', '음식점', '베이커리', '동네'] },
  { domain: 'game', words: ['게임', '로블록스', '미니게임', '캐주얼', '엔터테인먼트'] },
  { domain: 'brand', words: ['브랜드', '리브랜딩', '로고', '아이덴티티', '네이밍'] },
];

const GOALS: { key: GoalKey; label: string; metric: string; words: string[] }[] = [
  { key: 'money', label: '수익화', metric: '첫 4주 안에 매출 100만 원', words: ['수익', '돈', '매출', '판매', '월급', '부수입', '수익화', '벌'] },
  { key: 'growth', label: '성장·확산', metric: '4주 안에 신규 유입 1,000명', words: ['바이럴', '팔로워', '조회', '확산', '홍보', '유입', '성장'] },
  { key: 'launch', label: '출시·검증', metric: '2주 안에 첫 사용자 50명', words: ['출시', '런칭', '만들', '개발', '기획', '제작', '베타'] },
  { key: 'brand', label: '인지도·신뢰', metric: '8주 안에 검색량 2배', words: ['브랜딩', '인지도', '신뢰', '이미지', '평판'] },
  { key: 'efficiency', label: '효율화·자동화', metric: '주 5시간 절약', words: ['자동화', '효율', '절약', '줄이', '간단'] },
];

const CONSTRAINT_RULES: { label: string; words: string[]; budgetZero?: boolean }[] = [
  { label: '예산 0원', words: ['예산은 0', '예산 0', '무료로', '돈 없이', '0원', '노머니', '비용 없이', '돈이 없'], budgetZero: true },
  { label: '1인 운영', words: ['혼자', '1인', '나 혼자', '인력 없이'] },
  { label: '휴대폰만 사용', words: ['폰만', '휴대폰만', '모바일만', '컴퓨터 없이', 'pc 없이'] },
  { label: '짧은 시간 안에', words: ['빠르게', '당장', '급하게', '하루', '내일'] },
];

const TIME_WORDS = ['1주', '2주', '한 달', '1개월', '3개월', '6개월', '이번 달', '올해 안'];

/** 문자열 → 안정적인 시드 (같은 주제는 항상 같은 결과) */
export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pick<T>(arr: T[], rnd: () => number): T {
  return arr[Math.floor(rnd() * arr.length) % arr.length];
}

export function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STOP_PATTERN =
  /(기획해\s*줘|기획해주세요|짜\s*줘|짜주세요|만들어\s*줘|만들어주세요|만들어|해\s*줘|해주세요|알려\s*줘|알려주세요|제안해\s*줘|제안해주세요|분석해\s*줘|정리해\s*줘|세워\s*줘|구성해\s*줘|줘|주세요|부탁해|부탁드려요|싶어|싶습니다|할래|할게|합니다|해보자|해보고)/g;

function cleanSubject(topic: string): string {
  let s = topic.trim().replace(/\s+/g, ' ');
  s = s.replace(STOP_PATTERN, ' ');
  s = s.replace(/(전략|전략을|전략이|계획|아이디어|방안|방법|프로젝트)\s*$/g, '').trim();
  s = s.replace(/[.,!?~]+$/g, '').replace(/\s+/g, ' ').trim();
  if (!s) return topic.trim();
  if (s.length > 42) return s.slice(0, 42) + '…';
  return s;
}

export function detectDomain(topic: string): Domain {
  const t = topic.toLowerCase();
  let best: { domain: Domain; score: number } = { domain: 'general', score: 0 };
  for (const d of DOMAIN_KEYS) {
    const score = d.words.reduce((acc, w) => (t.includes(w) ? acc + w.length : acc), 0);
    if (score > best.score) best = { domain: d.domain, score };
  }
  return best.domain;
}

export function detectAudience(topic: string): AudienceInfo | null {
  const t = topic.toLowerCase();
  let best: { info: AudienceInfo; score: number } | null = null;
  for (const a of AUDIENCES) {
    const score = a.keys.reduce((acc, k) => (t.includes(k) ? acc + k.length : acc), 0);
    if (score > 0 && (!best || score > best.score)) best = { info: a, score };
  }
  return best ? best.info : null;
}

export function detectGoal(topic: string): { key: GoalKey; label: string; metric: string } {
  const t = topic.toLowerCase();
  let best: { key: GoalKey; label: string; metric: string; score: number } | null = null;
  for (const g of GOALS) {
    const score = g.words.reduce((acc, w) => (t.includes(w) ? acc + w.length : acc), 0);
    if (score > 0 && (!best || score > best.score)) best = { ...g, score };
  }
  if (!best) {
    const goal = GOALS[2];
    return { key: goal.key, label: goal.label, metric: goal.metric };
  }
  return { key: best.key, label: best.label, metric: best.metric };
}

export function analyzeTopic(topic: string): Analysis {
  const clean = topic.trim() || '새로운 아이디어 검증';
  const domain = detectDomain(clean);
  const audience = detectAudience(clean);
  const goal = detectGoal(clean);
  const lower = clean.toLowerCase();

  const constraints: string[] = [];
  let budgetZero = false;
  for (const rule of CONSTRAINT_RULES) {
    if (rule.words.some((w) => lower.includes(w))) {
      constraints.push(rule.label);
      if (rule.budgetZero) budgetZero = true;
    }
  }
  const time = TIME_WORDS.find((w) => lower.includes(w)) ?? '';
  const solo = constraints.includes('1인 운영') || lower.includes('혼자');
  if (!constraints.length) constraints.push('기본 실행 조건');

  const info = domainInfoLabel(domain);
  return {
    topic: clean,
    subject: cleanSubject(clean),
    domain,
    domainLabel: info,
    audience: audience ?? { ...DEFAULT_AUDIENCE },
    goal,
    constraints,
    budgetZero,
    solo,
    timeframe: time,
    keywords: [],
    seed: hashSeed(clean),
  };
}

function domainInfoLabel(domain: Domain): string {
  switch (domain) {
    case 'app':
      return '앱·서비스';
    case 'content':
      return '콘텐츠·SNS';
    case 'commerce':
      return '커머스·판매';
    case 'education':
      return '교육·정보상품';
    case 'finance':
      return '금융·투자';
    case 'offline':
      return '오프라인 매장';
    case 'game':
      return '게임·엔터테인먼트';
    case 'brand':
      return '브랜드·리브랜딩';
    default:
      return '일반 기획';
  }
}

export interface InterventionResult {
  analysis: Analysis;
  effects: string[];
  changed: boolean;
}

/** 회의 중 사용자 한마디를 분석 조건에 반영 */
export function applyIntervention(prev: Analysis, text: string): InterventionResult {
  const t = text.toLowerCase();
  const next: Analysis = {
    ...prev,
    constraints: [...prev.constraints],
    seed: (prev.seed + hashSeed(text)) >>> 0,
  };
  const effects: string[] = [];

  const audience = detectAudience(text);
  if (audience && audience.label !== prev.audience.label) {
    next.audience = { ...audience };
    effects.push(`타깃을 ‘${audience.label}’으로 조정`);
  } else if (t.includes('타깃') || t.includes('대상')) {
    next.audience = { ...prev.audience };
    effects.push('타깃 기준을 다시 확인');
  }

  const zero = CONSTRAINT_RULES[0].words.some((w) => t.includes(w));
  if (zero && !prev.budgetZero) {
    next.budgetZero = true;
    next.constraints = Array.from(new Set([...next.constraints, '예산 0원']));
    effects.push('예산 0원 조건을 반영해 무료 실행안으로 교체');
  }
  if (t.includes('1인') || t.includes('혼자')) {
    next.solo = true;
    next.constraints = Array.from(new Set([...next.constraints, '1인 운영']));
    effects.push('1인 운영 기준으로 업무량 축소');
  }
  if (t.includes('폰') || t.includes('모바일') || t.includes('컴퓨터 없이')) {
    next.constraints = Array.from(new Set([...next.constraints, '휴대폰만 사용']));
    effects.push('휴대폰만으로 가능한 실행 항목으로 조정');
  }
  const timeframe = TIME_WORDS.find((w) => t.includes(w));
  if (timeframe) {
    next.timeframe = timeframe;
    effects.push(`기간을 ${timeframe}로 설정`);
  }
  if (t.includes('빠르게') || t.includes('짧게') || t.includes('간단')) {
    next.constraints = Array.from(new Set([...next.constraints, '짧은 시간 안에']));
    effects.push('실행 단계를 4주→2주로 압축');
  }
  if (t.includes('구체') || t.includes('자세')) {
    effects.push('실행 문장을 더 구체적인 예시로 보강');
  }
  const goalHit = detectGoal(text);
  if (goalHit.key !== prev.goal.key && GOALS.some((g) => g.words.some((w) => t.includes(w)))) {
    next.goal = goalHit;
    effects.push(`목표를 ‘${goalHit.label}’으로 재설정`);
  }

  if (!effects.length) {
    effects.push('논의 방향에 의견을 반영하고 근거를 보강');
  }

  return { analysis: next, effects, changed: true };
}

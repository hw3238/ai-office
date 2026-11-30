import type { Analysis } from '../types';
import { makeRng } from '../engine/analyze';
import type { AppKind, AppSpec, PaletteKey } from './types';

interface KindRule {
  kind: AppKind;
  words: string[];
  weight?: number;
}

const KIND_RULES: KindRule[] = [
  { kind: 'game', words: ['게임', '미니게임', '로블록스', '반응속도', '기억력', '아케이드', '퍼즐'], weight: 2 },
  { kind: 'quiz', words: ['퀴즈', '진단', '테스트', 'mbti', '자가진단', '레벨테스트'], weight: 2 },
  { kind: 'dashboard', words: ['대시보드', '스캐너', '시그널', '분석', '지표', '관리', '트래커', '모니터링', '통계', '자동매매'], weight: 2 },
  { kind: 'calculator', words: ['계산기', '계산', '이자', '수익률', '환율', '견적'], weight: 2 },
  { kind: 'timer', words: ['타이머', '뽀모도로', '집중', '공부 시간', '스톱워치', '루틴'], weight: 2 },
  { kind: 'todo', words: ['할 일', '할일', '투두', '체크리스트', '습관', '일정 관리', 'todo'], weight: 2 },
  { kind: 'shop', words: ['쇼핑몰', '스토어', '상품', '판매', '커머스', '장바구니', '리셀', '굿즈'], weight: 2 },
  { kind: 'budget', words: ['가계부', '지출', '소비', '저축', '용돈', '예산 관리'], weight: 2 },
  { kind: 'form', words: ['설문', '신청서', '신청', '예약', '접수', '폼', '회원가입', '모집'], weight: 2 },
  { kind: 'landing', words: ['랜딩', '홈페이지', '사이트', '소개', '브랜드', '출시', '구독', '앱', '서비스', '전자책', '카페', '클래스'], weight: 1 },
];

export function detectAppKind(topic: string): AppKind {
  const t = topic.toLowerCase();
  let best: { kind: AppKind; score: number } = { kind: 'landing', score: 0 };
  for (const rule of KIND_RULES) {
    const hits = rule.words.filter((w) => t.includes(w));
    if (!hits.length) continue;
    const score = hits.reduce((acc, w) => acc + w.length * (rule.weight ?? 1), 0);
    if (score > best.score) best = { kind: rule.kind, score };
  }
  return best.kind;
}

const PALETTE_BY_DOMAIN: Record<string, PaletteKey> = {
  app: 'sky',
  content: 'peach',
  commerce: 'cream',
  education: 'lavender',
  finance: 'sky',
  offline: 'cream',
  game: 'peach',
  brand: 'lavender',
  general: 'cream',
};

const BRAND_A = ['하루', '모아', '온도', '소담', '피크', '담다', '오롯', '결', '여백', '새록'];
const BRAND_B: Record<AppKind, string[]> = {
  landing: ['픽', '랩', '스튜디오', '하우스'],
  dashboard: ['데스크', '뷰', '미터'],
  calculator: ['계산소', '플러스', '랩'],
  timer: ['타임', '포커스', '루틴'],
  todo: ['노트', '데일리', '체크'],
  quiz: ['진단소', '퀴즈랩', '테스트'],
  game: ['아케이드', '플레이', '게임즈'],
  form: ['폼', '접수소', '데스크'],
  shop: ['셀렉트', '마켓', '스토어'],
  budget: ['머니', '가계', '노트'],
};

export function brandName(topic: string, kind: AppKind, seed: number): string {
  void topic;
  const rnd = makeRng(seed + kind.length * 977);
  const a = BRAND_A[Math.floor(rnd() * BRAND_A.length)];
  const bPool = BRAND_B[kind];
  const b = bPool[Math.floor(rnd() * bPool.length)];
  return `${a}${b}`;
}

function core(subject: string): string {
  const words = ['미니게임', '게임', '타이머', '계산기', '가계부', '대시보드', '랜딩페이지', '랜딩 페이지', '페이지', '앱', '신청서', '폼', '퀴즈', '쇼핑몰'];
  let s = subject.trim();
  for (const w of words) {
    if (s.endsWith(` ${w}`) || s.endsWith(w)) {
      const cut = s.endsWith(` ${w}`) ? s.length - w.length - 1 : s.length - w.length;
      if (cut >= 3) s = s.slice(0, cut).trim();
      break;
    }
  }
  return s || subject;
}

function josa(word: string, withBatchim: string, without: string): string {
  const ch = word.trim().slice(-1);
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 ? withBatchim : without;
  return without;
}

export function landingTitle(audience: string, subjectRaw: string): string {
  const subject = core(subjectRaw);
  const tail = `${subject} 랜딩 페이지`;
  if (subject.includes(audience)) return tail;
  return `${audience}${josa(audience, '을', '를')} 위한 ${tail}`;
}

function titleFor(kind: AppKind, subjectRaw: string, audience: string, brand: string): string {
  const subject = core(subjectRaw);
  switch (kind) {
    case 'landing':
      return landingTitle(audience, subjectRaw);
    case 'dashboard':
      return `${subject} 한눈에 보는 ${brand}`;
    case 'calculator':
      return subject.includes('계산기') ? subject : `${subject} 계산기`;
    case 'timer':
      return subject.includes('타이머') ? subject : `${subject} 집중 타이머`;
    case 'todo':
      return `${subject} 오늘의 할 일`;
    case 'quiz':
      return `${subject} 5문항 진단`;
    case 'game':
      return `${subject} 미니게임`;
    case 'form':
      return `${subject} 신청서`;
    case 'shop':
      return `${subject} 셀렉션`;
    case 'budget':
      return subject.includes('가계부') ? subject : `${subject} 가계부`;
  }
}

function taglineFor(kind: AppKind, a: Analysis, brand: string): string {
  const subject = a.subject;
  switch (kind) {
    case 'landing':
      return `${a.audience.label}가 ${subject}를 3분 안에 경험하고 바로 결정할 수 있게 만들었어요.`;
    case 'dashboard':
      return `${subject}의 핵심 숫자만 모았습니다. 오늘 무엇을 할지 바로 보여요.`;
    case 'calculator':
      return `복잡한 ${subject} 계산을 숫자 입력만으로 끝냅니다.`;
    case 'timer':
      return `${subject}에 필요한 집중 시간을 재고, 끝나면 다음 행동을 알려줍니다.`;
    case 'todo':
      return `${subject}를 오늘 할 일 세 개로 줄여주는 ${brand}입니다.`;
    case 'quiz':
      return `${subject} 준비도를 5문항으로 확인하고 다음 한 걸음을 알려드려요.`;
    case 'game':
      return `3분 안에 끝나는 ${subject} 미니게임. 최고 기록에 도전해 보세요.`;
    case 'form':
      return `${subject} 신청을 3단계로 끝냅니다. 입력한 내용은 바로 확인할 수 있어요.`;
    case 'shop':
      return `${subject}에 필요한 것만 골라 담았습니다. 장바구니까지 한 화면에서.`;
    case 'budget':
      return `${subject} 지출을 기록하면 이번 달 쓸 수 있는 돈을 바로 알려줍니다.`;
  }
}

const ITEMS_BY_KIND: Record<AppKind, string[]> = {
  landing: [
    '3분이면 첫 결과물',
    '광고 없는 깔끔한 화면',
    '모바일에서도 그대로',
    '무료로 시작, 필요할 때만 결제',
  ],
  dashboard: ['오늘의 핵심 지표', '7일 추이 그래프', '항목별 비중', '최근 활동 기록'],
  calculator: ['기본 계산', '퍼센트 계산', '계산 기록', '키보드 입력 지원'],
  timer: ['25분 집중', '5분 휴식', '세션 기록', '알림 소리'],
  todo: ['오늘 할 일 추가', '완료 체크', '진행률 확인', '자동 저장'],
  quiz: ['5문항 진단', '즉시 채점', '문항별 해설', '다시 도전'],
  game: ['3분 미니게임', '최고 기록 저장', '난이도 선택', '모바일 터치 지원'],
  form: ['3단계 입력', '입력값 검증', '제출 전 확인', '신청 완료 안내'],
  shop: ['상품 6종', '장바구니', '수량·합계 계산', '주문 완료 안내'],
  budget: ['지출 기록', '카테고리 합계', '이번 달 잔액', '자동 저장'],
};

function featuresFor(kind: AppKind): string[] {
  switch (kind) {
    case 'landing':
      return ['hero', 'stats', 'features', 'steps', 'pricing', 'signup', 'faq', 'footer'];
    case 'dashboard':
      return ['hero', 'kpi', 'chart', 'table', 'footer'];
    case 'calculator':
      return ['hero', 'calculator', 'history', 'footer'];
    case 'timer':
      return ['hero', 'timer', 'sessions', 'footer'];
    case 'todo':
      return ['hero', 'todo', 'footer'];
    case 'quiz':
      return ['hero', 'quiz', 'footer'];
    case 'game':
      return ['hero', 'game', 'footer'];
    case 'form':
      return ['hero', 'form', 'footer'];
    case 'shop':
      return ['hero', 'shop', 'footer'];
    case 'budget':
      return ['hero', 'budget', 'footer'];
  }
}

export function buildSpec(topic: string, analysis: Analysis): AppSpec {
  const kind = detectAppKind(topic);
  const seed = analysis.seed;
  const brand = brandName(topic, kind, seed);
  return {
    kind,
    brand,
    title: titleFor(kind, analysis.subject, analysis.audience.label, brand),
    tagline: taglineFor(kind, analysis, brand),
    audience: analysis.audience.label,
    palette: PALETTE_BY_DOMAIN[analysis.domain] ?? 'cream',
    features: featuresFor(kind),
    items: ITEMS_BY_KIND[kind],
    notes: [],
    scale: 1,
  };
}

export const KIND_LABEL: Record<AppKind, string> = {
  landing: '랜딩 페이지',
  dashboard: '대시보드',
  calculator: '계산기',
  timer: '타이머',
  todo: '할 일 앱',
  quiz: '진단 퀴즈',
  game: '미니게임',
  form: '신청 폼',
  shop: '미니 쇼핑몰',
  budget: '가계부',
};

/** 결과물 파일 이름 */
export function fileNameOf(spec: AppSpec): string {
  return `${spec.brand}-${spec.kind}.html`;
}

/** 대화에 쓰는 짧은 결과물 설명 */
export function describeSpec(spec: AppSpec): string {
  return `${KIND_LABEL[spec.kind]} · ${spec.title}`;
}

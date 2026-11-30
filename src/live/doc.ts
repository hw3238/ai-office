import type { LiveSession } from './types';
import { PALETTES } from './types';
import { KIND_LABEL } from './classify';

/** 실행 결과와 함께 내려받는 기획 메모 (Markdown) */
export function buildDoc(session: LiveSession): string {
  const { analysis: a, spec } = session;
  const lines: string[] = [];
  lines.push(`# ${spec.title}`);
  lines.push('');
  lines.push(`> ${spec.tagline}`);
  lines.push('');
  lines.push(`- 결과물: ${KIND_LABEL[spec.kind]} (${spec.brand})`);
  lines.push(`- 대상: ${a.audience.label}`);
  lines.push(`- 목표: ${a.goal.label} · ${a.goal.metric}`);
  lines.push(`- 톤: ${PALETTES[spec.palette].name}`);
  lines.push(`- 만든 시각: ${new Date(session.createdAt).toLocaleString('ko-KR')}`);
  lines.push('');
  lines.push('## 이번 작업에서 만든 것');
  lines.push('');
  spec.features.forEach((f, i) => lines.push(`${i + 1}. ${featureName(f)}`));
  lines.push('');
  lines.push('## 화면 구성');
  lines.push('');
  spec.items.forEach((it) => lines.push(`- ${it}`));
  lines.push('');
  lines.push('## 실행 방법');
  lines.push('');
  lines.push('1. 결과물 미리보기에서 바로 눌러 확인합니다.');
  lines.push('2. ‘HTML 내려받기’로 파일을 저장합니다.');
  lines.push('3. 파일을 브라우저에서 열면 서버 없이도 그대로 동작합니다.');
  lines.push('');
  if (spec.notes.length) {
    lines.push('## 요청 반영 내역');
    lines.push('');
    spec.notes.forEach((n) => lines.push(`- ${n}`));
    lines.push('');
  }
  lines.push('## 다음 단계 제안');
  lines.push('');
  lines.push(`- ${a.audience.label} 10명에게 보여주고 첫 화면 반응을 기록합니다.`);
  lines.push(`- 목표 지표(${a.goal.metric})를 한 줄로 정하고 2주 뒤 비교합니다.`);
  lines.push('- 반응이 좋은 화면 하나만 남기고 나머지는 다음 버전으로 넘깁니다.');
  lines.push('');
  lines.push('---');
  lines.push('AI 오피스 · 회의 → 작업 → 실행까지 자동으로 완주한 결과물');
  return lines.join('\n');
}

export function featureName(key: string): string {
  const map: Record<string, string> = {
    hero: '첫 화면(핵심 메시지·행동 버튼)',
    stats: '숫자 지표 카드',
    features: '기능 소개',
    steps: '사용 순서',
    pricing: '가격 안내',
    signup: '신청 폼',
    faq: '자주 묻는 질문',
    footer: '하단 정보',
    kpi: '핵심 지표 카드',
    chart: '추이 차트',
    table: '기록 표',
    calculator: '계산기',
    history: '계산 기록',
    timer: '집중 타이머',
    sessions: '세션 기록',
    todo: '할 일 목록',
    quiz: '진단 퀴즈',
    game: '미니게임',
    form: '신청 폼',
    shop: '상품 목록·장바구니',
    budget: '가계부 기록',
    auth: '로그인·계정',
    search: '화면 검색',
    share: '공유 버튼',
    loading: '로딩 애니메이션',
  };
  return map[key] ?? key;
}

import type { Analysis, Expert } from '../types';
import { PALETTES, type AppSpec, type Beat } from './types';
import { KIND_LABEL, describeSpec } from './classify';

export interface Roster {
  cota: string;
  hark: string;
  ria: string;
  theo: string;
  momo: string;
  jun: string;
  all: string[];
}

/** 참여자 중에서 역할별 진행자를 정한다 (초대·내보내기에도 안전) */
export function makeRoster(team: Expert[], participants: string[]): Roster {
  const members = team.filter((e) => participants.includes(e.id));
  const pool = members.length ? members : team;
  const byId = (id: string) => pool.find((e) => e.id === id)?.id;
  const byDept = (dept: string) => pool.find((e) => e.dept === dept)?.id;
  const first = pool[0]?.id ?? 'cota';
  const cota = byId('cota') ?? byDept('strategy') ?? first;
  const hark = byId('hark') ?? pool.find((e) => e.dept === 'strategy' && e.id !== cota)?.id ?? cota;
  const ria = byId('ria') ?? byDept('marketing') ?? first;
  const theo = byId('theo') ?? pool.find((e) => e.dept === 'marketing' && e.id !== ria)?.id ?? ria;
  const momo = byId('momo') ?? byDept('product') ?? first;
  const jun = byId('jun') ?? pool.find((e) => e.dept === 'product' && e.id !== momo)?.id ?? momo;
  return { cota, hark, ria, theo, momo, jun, all: pool.map((e) => e.id) };
}

function n(text: string, max = 46): string {
  const t = text.replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

/** 회의 → 자동 작업 → 실제 결과물 실행까지 이어지는 실시간 대본 */
export function createScript(topic: string, a: Analysis, spec: AppSpec, roster: Roster): Beat[] {
  void topic;
  const kindLabel = KIND_LABEL[spec.kind];
  const palette = PALETTES[spec.palette];
  const subject = n(a.subject, 30);
  const audience = a.audience.label;
  const first = spec.items[0] ?? '첫 화면';
  const second = spec.items[1] ?? '두 번째 화면';
  const third = spec.items[2] ?? '결과 확인';
  const beats: Beat[] = [];
  let k = 0;
  const push = (b: Omit<Beat, 'id' | 'delay'> & { delay?: number }) => {
    k += 1;
    beats.push({ id: `b${k}`, delay: b.delay ?? 1500, ...b });
  };

  /* ── 1. 회의 (회의실에 모여 실시간으로) ── */
  push({
    actor: roster.cota,
    stage: 'meet',
    delay: 900,
    chip: '🗒️ 회의 진행 중',
    text: `‘${subject}’ 건으로 모였습니다. 오늘 목표는 ${a.goal.metric}, 기준은 ${audience}입니다. 얘기만 하고 끝내지 않고 ${kindLabel}까지 실제로 만들어서 바로 눌러볼 수 있게 합시다.`,
  });
  push({
    actor: roster.hark,
    stage: 'meet',
    text: `먼저 확인할 게 있어요. ${a.audience.insight} 그래서 첫 화면에서 ‘${first}’이 안 보이면 나머지는 볼 필요도 없습니다. 이걸 1번 기준으로 잡죠.`,
  });
  push({
    actor: roster.momo,
    stage: 'meet',
    text: `그러면 ${kindLabel} 구조로 갑니다. 첫 화면에 핵심 한 덩어리, 그 아래에 ${second}, 마지막에 ${third}. 버튼은 두 개만 남길게요.`,
  });
  push({
    actor: roster.jun,
    stage: 'meet',
    text: `구현은 파일 하나로 갑니다. HTML·CSS·JS를 한 파일에 넣고, 오피스 안 샌드박스에서 바로 실행해요. 서버 없이도 저장이 되게 만들어 두겠습니다.`,
  });
  push({
    actor: roster.ria,
    stage: 'meet',
    text: `문구는 ‘${n(spec.title, 34)}’로 시작하고, 첫 문장은 결과를 먼저 말합니다. “${n(spec.tagline, 52)}” 이 톤으로 갈게요.`,
  });
  push({
    actor: roster.theo,
    stage: 'meet',
    text: `${audience} 기준으로 확인할 숫자는 두 개입니다. 첫 화면에서 다음 행동까지 간 비율, 그리고 다시 돌아온 비율. 화면에 그 숫자를 볼 수 있게 넣죠.`,
  });
  push({
    actor: roster.hark,
    stage: 'meet',
    text: `한 가지 더. 우리가 만든 걸 직접 눌러보지 않으면 또 ‘보고서만 그럴듯한’ 결과가 됩니다. 완성되면 제가 버튼·입력·모바일 순서로 한 번 검증하겠습니다.`,
  });
  push({
    actor: roster.cota,
    stage: 'meet',
    delay: 1700,
    chip: '✅ 회의 합의 완료',
    text: `정리됐습니다. ${kindLabel}, 색은 ${palette.name}, 첫 화면은 ${first}. 여기서 회의 끝내고 바로 작업 들어갑니다. 각자 자리로 가서 만들기 시작해요.`,
  });

  /* ── 2. 작업 (각자 책상으로 걸어가 실제 제작) ── */
  push({
    actor: roster.momo,
    stage: 'work',
    delay: 1900,
    chip: '🎨 시안 제작 중',
    text: `레이아웃 잡았습니다. ${audience}가 엄지로 쓰는 걸 기준으로 여백과 버튼 크기부터 맞췄어요. 이제 코드로 넘길게요.`,
  });
  push({
    actor: roster.jun,
    stage: 'work',
    delay: 2100,
    chip: '💻 코드 작성 중',
    text: `1차 구조 코드 완성했습니다. ${spec.brand} 로고, 첫 화면, ${second}, ${third}까지 넣었고 외부 라이브러리 없이 혼자 돌아갑니다.`,
  });
  push({
    actor: roster.jun,
    stage: 'work',
    delay: 900,
    chip: '▶️ 미리보기 실행',
    build: true,
    preview: true,
    text: `빌드하고 샌드박스에서 실행합니다. 화면 오른쪽 ‘실행 결과’에서 바로 눌러보실 수 있어요.`,
  });
  push({
    actor: roster.ria,
    stage: 'work',
    delay: 1500,
    chip: '✍️ 문구 다듬는 중',
    text: `첫 문장을 조금 줄였어요. “${n(spec.tagline, 48)}” — 한 줄에 들어가고, 스크롤하지 않아도 뜻이 남습니다.`,
  });
  push({
    actor: roster.theo,
    stage: 'work',
    delay: 1300,
    chip: '📈 지표 확인 중',
    text: `숫자 카드와 확인 지표를 넣었습니다. 지금 화면에서 실제로 바뀌는 값으로 보이게 했어요.`,
    spec: (() => {
      const extra: string[] = [];
      if (spec.kind === 'landing' && !spec.features.includes('stats')) extra.push('stats');
      if (spec.kind === 'dashboard' && !spec.features.includes('chart')) extra.push('chart');
      return extra.length ? { features: [...spec.features, ...extra] } : undefined;
    })(),
  });
  push({
    actor: roster.jun,
    stage: 'work',
    delay: 1200,
    chip: '▶️ 다시 실행',
    preview: true,
    text: `반영했고 다시 실행했습니다. 이번엔 첫 화면이 바로 보이고, 버튼도 눌러집니다.`,
  });
  push({
    actor: roster.hark,
    stage: 'review',
    delay: 1400,
    chip: '🔍 검증 중',
    text: `제가 직접 눌러봤습니다. 화면 전환·입력·모바일 폭까지 확인했고, 막히는 곳은 없습니다. 다만 여백이 조금 좁아서 한 번만 더 손보죠.`,
  });
  push({
    actor: roster.momo,
    stage: 'work',
    delay: 1200,
    chip: '🎨 마무리 조정',
    text: `여백과 카드 둥글기를 조정하고, 색 대비도 다시 맞췄습니다. 이제 ${palette.name} 톤이 한 번에 보여요.`,
    spec: { scale: 1.02, notes: [...spec.notes, '마무리 여백·대비 조정'] },
  });
  push({
    actor: roster.jun,
    stage: 'work',
    delay: 900,
    chip: '▶️ 최종 실행',
    preview: true,
    text: `최종 빌드 실행 완료. 콘솔 오류 없이 돌아가고, ${describeSpec(spec)} 상태로 열립니다.`,
  });
  push({
    actor: roster.cota,
    stage: 'review',
    delay: 1400,
    final: true,
    chip: '🎉 작업 완료',
    text: `완성했습니다. ${kindLabel} ‘${n(spec.title, 32)}’ — ${spec.features.length}개 구성, ${palette.name} 톤, ${audience} 기준으로 만들었습니다. 미리보기에서 직접 눌러보시고, 고치고 싶은 부분은 아래에 한마디만 적어주세요. 바로 반영해서 다시 실행합니다.`,
  });

  return beats;
}

/** 완료 후 상태 표시용 */
export function liveSummary(spec: AppSpec): string {
  return `${KIND_LABEL[spec.kind]} · ${spec.title} · ${PALETTES[spec.palette].name}`;
}

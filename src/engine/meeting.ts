import type {
  Analysis,
  ChecklistItem,
  Dept,
  Meeting,
  Report,
  Risk,
  Speech,
  SpeechKind,
  Strategy,
  TeamDraft,
  Expert,
} from '../types';
import { DEPTS, DEPT_BY_KEY, teamOf } from '../data/experts';
import { domainInfo, type DomainInfo, type Play } from './knowledge';
import { analyzeTopic, applyIntervention, makeRng, pick } from './analyze';

const PAIN: Record<string, string> = {
  app: '설치해도 다시 열지 않는 문제',
  content: '좋은 콘텐츠인데 저장되지 않는 문제',
  commerce: '상세페이지까지 왔는데 결제하지 않는 문제',
  education: '사고 나서 끝까지 하지 않는 문제',
  finance: '규칙 없이 들어가서 한 번에 잃는 문제',
  offline: '지도에서 발견되지 않아 지나치는 문제',
  game: '첫 30초에 재미를 못 느끼고 나가는 문제',
  brand: '채널마다 다른 회사처럼 보이는 문제',
  general: '아이디어는 있는데 첫 실행으로 넘어가지 못하는 문제',
};

function fill(t: string, a: Analysis): string {
  return t
    .replace(/\{audience\}/g, a.audience.label)
    .replace(/\{subject\}/g, a.subject)
    .replace(/\{goal\}/g, a.goal.label);
}

interface Ctx {
  a: Analysis;
  d: DomainInfo;
  rnd: () => number;
  used: Set<string>;
}

function take<T>(ctx: Ctx, pool: T[], keyOf: (v: T) => string): T {
  let best = pick(pool, ctx.rnd);
  for (let i = 0; i < pool.length; i += 1) {
    const cand = pool[(Math.floor(ctx.rnd() * pool.length) + i) % pool.length];
    if (!ctx.used.has(keyOf(cand))) {
      best = cand;
      break;
    }
  }
  ctx.used.add(keyOf(best));
  return best;
}

function playOf(ctx: Ctx, dept?: Dept): Play {
  const pool = dept ? ctx.d.plays.filter((p) => p.dept === dept) : ctx.d.plays;
  return take(ctx, pool.length ? pool : ctx.d.plays, (p) => p.title);
}

function constraintLine(a: Analysis): string {
  if (a.budgetZero) return '예산이 0원이라 돈 쓰는 항목은 전부 뒤로 미뤘습니다';
  if (a.solo) return '혼자 감당해야 하니까 업무량을 절반으로 줄였습니다';
  if (a.timeframe) return `${a.timeframe} 안에 끝내야 하니 이번 단계는 두 개만 남겼습니다`;
  return '4주 안에 확인할 수 있는 크기로 잘랐습니다';
}

type LineFn = (ctx: Ctx) => string;

/** 팀 소회의용 — 직원별 발언 뱅크 */
const TEAM_VOICE: Record<string, LineFn[]> = {
  cota: [
    (c) =>
      `먼저 목표를 하나로 좁히죠. 이번에 확인할 숫자는 ${c.a.goal.metric}입니다. 이 기준에서 보면 ${c.a.subject}에서 제일 먼저 할 일은 범위를 줄이는 거예요.`,
    (c) => {
      const p = playOf(c, 'strategy');
      return `${c.d.trends[0]} 그래서 이번 안은 ‘${p.title}’을 1순위로 잡겠습니다. ${c.a.audience.label}에게 설명이 필요 없는 쪽이 이깁니다.`;
    },
    (c) =>
      `방향은 이렇게 정리합니다. ${constraintLine(c.a)}, 대신 첫 결과물은 반드시 이번 주에 보여줍니다. 결과물이 없으면 회의는 취미가 됩니다.`,
    (c) =>
      `한 가지만 짚고 갈게요. 우리가 지금 고민하는 건 ‘무엇을 만들까’가 아니라 ‘누구의 어떤 불편을 먼저 없앨까’입니다. ${PAIN[c.a.domain]}부터 봅시다.`,
  ],
  hark: [
    (c) => {
      const p = playOf(c, 'strategy');
      return `좋습니다. 그런데 ‘${p.title}’이 통한다는 근거가 있나요? 지금은 가설입니다. 가설이면 2주 안에 확인할 실험을 같이 정해야 합니다.`;
    },
    (c) => {
      const r = take(c, c.d.risks, (v) => v.title);
      return `실패 요인부터 적죠. ${r.why} 이걸 지금 안 적으면 4주 뒤에 똑같은 자리에서 다시 만납니다.`;
    },
    (c) => {
      const k = take(c, c.d.kpis, (v) => v.name);
      return `그래서 판단 기준은 숫자 하나로 두는 게 좋습니다. ${k.name} ${k.target}. 이 숫자만 보면 다음 회의에서 말이 짧아집니다.`;
    },
    (c) =>
      `반대 의견 하나만. ${c.a.audience.label}이 정말 그 문구에 반응할까요? ${c.a.audience.insight} 그렇다면 우리가 보여줘야 하는 건 설명이 아니라 장면입니다.`,
  ],
  ria: [
    (c) => {
      const hook = take(c, c.d.hooks, (v) => v);
      return `표현부터 볼게요. “${hook}” 같은 말에 멈춥니다. ${c.a.audience.label}은 기능 설명을 두 번째 문장부터 읽어요.`;
    },
    (c) =>
      `채널은 ${c.a.audience.channel} 한 곳부터 갑니다. 세 곳을 동시에 하면 셋 다 어설퍼지고, 계정 정체성도 흐려집니다.`,
    (c) => {
      const p = playOf(c, 'marketing');
      return `결과물 끝에 한 줄을 고정하죠. ‘${p.tag}’를 묻는 질문 하나만 넣어도 저장과 댓글이 붙습니다.`;
    },
    (c) =>
      `카피는 ${c.d.hooks.length > 1 ? '세 개를 만들어 놓고' : '하나만'} 같은 화면에서 비교합시다. 제가 고른 첫 문장은 손실을 말하는 쪽입니다. ${c.a.subject}를 자랑하는 문장은 아무도 저장하지 않아요.`,
  ],
  theo: [
    () =>
      `퍼널로 보면 지금 비어 있는 칸이 있어요. 유입은 만들 수 있는데 첫 결과물까지 가는 단계가 없습니다. 그 칸을 먼저 채웁시다.`,
    (c) => {
      const p = playOf(c, 'marketing');
      const k = take(c, c.d.kpis, (v) => v.name);
      return `숫자로 잡으면 이렇습니다. ${p.title}로 ${k.name} ${k.target}. 2주마다 보고, 안 되면 그 자리에서 바꿉니다.`;
    },
    (c) =>
      `가격은 마지막에 붙입니다. 가치를 한 번도 못 느낀 사람에게 결제 화면을 먼저 보여주면 전환은 1%도 안 나옵니다. ${c.a.goal.label}은 경험 다음에 옵니다.`,
    (c) =>
      `그리고 채널별 비용을 꼭 적어두세요. ${c.a.constraints.join(', ')} 조건에서는 ‘무료로 몇 명을 데려왔는지’가 핵심 지표가 됩니다.`,
  ],
  momo: [
    () =>
      `화면은 세 단계로 줄이면 됩니다. 시작 → 결과 → 저장. 이 사이에 넣고 싶은 건 다음 버전으로 미루는 게 맞아요.`,
    (c) => {
      const p = playOf(c, 'product');
      return `‘${p.title}’을 화면으로 옮기면 첫 화면에 카드 하나만 남습니다. 버튼은 두 개, 설명은 한 줄. 그게 전부예요.`;
    },
    () =>
      `디테일은 두 곳만 잡습니다. 기다리는 순간과 완료되는 순간. 여기에 애니메이션 하나씩만 넣어도 완성도가 확 올라갑니다.`,
    (c) =>
      `색은 ${c.a.domain === 'finance' ? '차분한 톤으로, 숫자는 크게' : '따뜻한 톤으로, 결과는 크게'} 가져가겠습니다. ${c.a.audience.label}은 정보보다 분위기를 먼저 판단하니까요.`,
  ],
  jun: [
    () =>
      `구현 범위부터 자릅시다. 이번 주에 만들 수 있는 건 화면 두 개와 저장 하나입니다. 그 이상은 일정이 무너집니다.`,
    (c) => {
      const p = playOf(c, 'product');
      return `‘${p.title}’은 서버 없이 기기 저장만으로도 충분합니다. 계정과 결제는 두 번째 버전에 붙이죠. 그게 가장 빠릅니다.`;
    },
    () =>
      `일정은 3일 단위로 끊습니다. 3일마다 실제로 돌아가는 걸 확인하고, 안 되면 기능을 줄입니다. 늘리는 선택지는 마지막까지 두지 않습니다.`,
    (c) =>
      `운영은 자동화부터 생각하죠. ${c.a.solo ? '혼자 운영하니까' : '사람 손이 많이 가니까'} 반복 작업은 첫날부터 스크립트로 빼두는 게 맞습니다.`,
  ],
};

const CUSTOM_VOICE: LineFn[] = [
  (c) => `제 분야에서 보면 ${c.a.subject}는 아직 확인되지 않은 가정이 많습니다. 하나씩 숫자로 바꿔보죠.`,
  (c) => `${c.a.audience.label} 기준으로 보면 지금 필요한 건 더 많은 기능이 아니라 더 짧은 설명입니다.`,
  (c) => `제가 맡을 부분은 실행 순서 정리입니다. ${c.a.subject}를 이번 주에 할 일 세 개로 줄여서 다시 말씀드릴게요.`,
];

/** 팀 소회의 생성 */
function buildTeamStage(meeting: Meeting, members: Expert[], dept: Dept, ctx: Ctx): Speech[] {
  const out: Speech[] = [];
  const deptInfo = DEPT_BY_KEY[dept];
  const rounds = members.length >= 2 ? 4 : 3;
  let minute = meeting.speeches.length ? 12 : 1;
  for (let i = 0; i < rounds; i += 1) {
    const member = members[i % members.length];
    const bank = TEAM_VOICE[member.id] ?? CUSTOM_VOICE;
    const fn = bank[(i + ctx.a.seed) % bank.length] as LineFn;
    const text = fill(fn(ctx), ctx.a);
    out.push({
      id: `${dept}-t${i}`,
      expertId: member.id,
      stage: 'team',
      dept,
      kind: i === rounds - 1 ? 'draft' : i === 2 ? 'challenge' : 'proposal',
      text,
      minute: minute + i * 2,
    });
  }
  if (!out.length) {
    out.push({
      id: `${dept}-t0`,
      expertId: members[0]?.id ?? 'cota',
      stage: 'team',
      dept,
      kind: 'draft',
      text: `${deptInfo.name}에서는 이번 안을 이렇게 정리했습니다: ${ctx.d.plays[0].title}부터 시작합니다.`,
      minute,
    });
  }
  return out;
}

function buildDraft(ctx: Ctx, dept: Dept, members: Expert[]): TeamDraft {
  const lead = members[0];
  const own = ctx.d.plays.filter((p) => p.dept === dept);
  const picks = (own.length ? own : ctx.d.plays).slice(0, 2);
  const points = picks.map((p) => p.title);
  if (points.length < 2) points.push(ctx.d.free[0]);
  const quote =
    dept === 'strategy'
      ? '범위를 줄이고, 숫자 하나로 판단한다'
      : dept === 'marketing'
        ? '한 채널, 한 문장, 한 번의 결과물'
        : '첫 화면에서 결과가 보이게 만든다';
  return {
    dept,
    leadId: lead.id,
    title: `${ctx.a.subject} · ${DEPT_BY_KEY[dept].short} 실행안`,
    points,
    quote,
  };
}

interface JointLine {
  expertId: string;
  kind: SpeechKind;
  text: string;
}

function buildJoint(ctx: Ctx, drafts: TeamDraft[], members: Expert[]): JointLine[] {
  const a = ctx.a;
  const lines: JointLine[] = [];
  const leadOf = (d: Dept) => drafts.find((x) => x.dept === d)?.leadId ?? members[0].id;
  const has = (d: Dept) => drafts.some((x) => x.dept === d);

  lines.push({
    expertId: 'cota',
    kind: 'summary',
    text: `두 팀 초안 나왔습니다. 겹치는 부분은 버리고 서로 다른 지점만 남기죠. 목표는 ${a.goal.metric}, 기준은 ${a.audience.label}입니다.`,
  });

  if (has('strategy')) {
    const d = drafts.find((x) => x.dept === 'strategy')!;
    lines.push({
      expertId: d.leadId,
      kind: 'proposal',
      text: `전략·기획실 초안입니다. ${d.points[0]}, 그리고 ${d.points[1] ?? '실행 순서 정리'}. 결론은 “${d.quote}”입니다.`,
    });
  }
  if (has('marketing')) {
    const d = drafts.find((x) => x.dept === 'marketing')!;
    lines.push({
      expertId: d.leadId,
      kind: 'proposal',
      text: `마케팅·그로스팀은 이렇게 봤습니다. ${d.points[0]}부터 시작하고, 채널은 ${a.audience.channel} 한 곳으로 좁힙니다.`,
    });
  }
  if (has('product')) {
    const d = drafts.find((x) => x.dept === 'product')!;
    lines.push({
      expertId: d.leadId,
      kind: 'proposal',
      text: `디자인·개발팀은 ${d.points[0]}을 첫 화면 기준으로 잡았습니다. 구현은 화면 두 개와 저장 하나, 3일 단위로 확인합니다.`,
    });
  }

  const challenge = ctx.d.risks[0];
  const harkLine = members.some((m) => m.id === 'hark')
    ? {
        expertId: 'hark',
        kind: 'challenge' as SpeechKind,
        text: `잠깐. 세 팀 다 좋은데, 측정이 빠졌습니다. ${challenge.why} ${challenge.fix} 이걸 체크리스트에 넣어야 합니다.`,
      }
    : {
        expertId: leadOf('strategy'),
        kind: 'challenge' as SpeechKind,
        text: `한 가지 빠졌습니다. 측정 기준이 없으면 다음 회의에서 같은 얘기를 반복합니다. 지표 하나를 정하고 체크리스트에 넣죠.`,
      };
  lines.push(harkLine);

  lines.push({
    expertId: members.some((m) => m.id === 'theo') ? 'theo' : leadOf('marketing'),
    kind: 'support',
    text: `동의합니다. 대신 지표는 하나만 봅시다. ${ctx.d.kpis[0].name} ${ctx.d.kpis[0].target}. 그리고 첫 결과물까지 걸리는 시간을 5분 안으로 줄이는 게 두 번째 목표입니다.`,
  });

  lines.push({
    expertId: members.some((m) => m.id === 'ria') ? 'ria' : leadOf('marketing'),
    kind: 'proposal',
    text: `문구는 제가 한 줄로 정리하겠습니다. “${ctx.d.hooks[0]}”. 이 문장으로 결과 카드와 프로필 첫 줄을 같이 맞추면 채널이 하나로 보입니다.`,
  });

  const productLead = has('product') ? leadOf('product') : members[0].id;
  lines.push({
    expertId: productLead,
    kind: 'support',
    text: a.budgetZero
      ? `예산 0원이면 구현은 더 단순해집니다. 기기 저장, 직접 만든 결과 카드, 수작업 안내로 충분합니다. 대신 손이 많이 가는 부분은 첫 주에 자동화해 둡니다.`
      : `구현은 이번 주 안에 가능합니다. 화면 두 개와 저장 하나, 결과 카드 한 장. 그 이상은 다음 버전으로 넘기고 일정을 지킵시다.`,
  });

  lines.push({
    expertId: 'cota',
    kind: 'summary',
    text: `${a.budgetZero ? '예산 0원 조건을 반영해 ' : ''}이렇게 합의합니다. 첫째, ${ctx.d.plays[0].tag}부터. 둘째, 지표는 ${ctx.d.kpis[0].name} 하나. 셋째, 이번 주에 결과물 하나를 만들어 ${a.audience.label} 10명에게 직접 보여줍니다. 반대 없으면 보고서로 넘어갑니다.`,
  });

  return lines;
}

function buildChecklist(ctx: Ctx, a: Analysis, members: Expert[]): ChecklistItem[] {
  const owner = (dept: Dept) => teamOf(members, dept)[0]?.id ?? members[0].id;
  const items: ChecklistItem[] = [];
  const push = (dept: Dept, text: string) =>
    items.push({ id: `c${items.length + 1}`, dept, text, ownerId: owner(dept), done: false });

  const productPlay = ctx.d.plays.find((p) => p.dept === 'product') ?? ctx.d.plays[0];
  const marketingPlay = ctx.d.plays.find((p) => p.dept === 'marketing') ?? ctx.d.plays[1];
  const strategyPlay = ctx.d.plays.find((p) => p.dept === 'strategy') ?? ctx.d.plays[0];

  push('strategy', `이번 주 할 일 3개와 버릴 일 3개를 문서로 확정 (${strategyPlay.title})`);
  push('strategy', `${ctx.d.kpis[0].name} 측정 방법을 정하고 오늘 첫 수치 기록`);
  push('strategy', `${a.audience.label} 10명에게 직접 보여주고 불편한 점 3개 수집`);

  push('marketing', `“${ctx.d.hooks[0]}” 문구로 게시물 3개 작성해 반응 비교`);
  push('marketing', `${a.audience.channel}에서 이번 주 3회 발행 (${marketingPlay.tag} 중심)`);
  push('marketing', `결과 카드에 공유 링크 넣고 유입·저장 수 확인`);

  push('product', `${productPlay.title} 시안 1개를 이번 주 안에 만들기`);
  push('product', `첫 화면에서 기능 3개 제거하고 결과 미리보기 1개만 남기기`);
  push('product', `베타 사용자 5명이 5분 안에 첫 결과물에 도달하는지 확인`);

  if (a.budgetZero) {
    items.forEach((it) => {
      if (it.dept === 'marketing') it.text += ' · 무료 채널만 사용';
    });
  }
  return items;
}

function buildStrategies(ctx: Ctx, a: Analysis): Strategy[] {
  const order: Dept[] = ['product', 'marketing', 'strategy'];
  const out: Strategy[] = [];
  for (const dept of order) {
    const pool = ctx.d.plays.filter((p) => p.dept === dept);
    const play = pool.length ? take(ctx, pool, (p) => p.title) : take(ctx, ctx.d.plays, (p) => p.title);
    const desc = fill(play.desc, a) + (a.budgetZero && play.dept === 'marketing' ? ` 무료 실행은 ${ctx.d.free.slice(0, 2).join(', ')}부터.` : '');
    out.push({
      title: fill(play.title, a),
      desc,
      why: fill(play.why, a),
      dept,
      ownerId: 'cota',
    });
  }
  return out;
}

function buildRisks(ctx: Ctx, a: Analysis): Risk[] {
  const risks: Risk[] = ctx.d.risks.slice(0, 2).map((r) => ({
    title: r.title,
    level: r.level,
    why: r.why,
    fix: r.fix,
  }));
  if (a.budgetZero) {
    risks.push({
      title: '예산 0원 → 시간이 비용이 되는 구조',
      level: '보통',
      why: '돈을 아끼는 대신 사람 손이 많이 들어 2주 뒤에 지칩니다.',
      fix: '반복 작업 3개를 첫날 자동화하고, 매주 손으로 할 일을 2개 이하로 제한합니다.',
    });
  } else if (a.solo) {
    risks.push({
      title: '1인 운영에서 일정이 밀리는 것',
      level: '보통',
      why: '기획·제작·운영을 혼자 하면 첫 주에 절반이 밀립니다.',
      fix: '이번 주 산출물을 1개로 고정하고, 나머지는 다음 주 목록으로 넘깁니다.',
    });
  } else {
    risks.push({
      title: '첫 결과물이 늦어지는 것',
      level: '보통',
      why: '준비가 길어지면 피드백 없이 확신만 커집니다.',
      fix: '2주 안에 사람 10명에게 보여주는 일정을 달력에 먼저 넣습니다.',
    });
  }
  risks.push({
    title: '반응이 안 나올 때의 판단 기준 부재',
    level: '낮음',
    why: '기준이 없으면 한 번의 저조한 결과에 방향을 통째로 바꿉니다.',
    fix: `2주 뒤 ${ctx.d.kpis[0].name}이 목표의 절반에 못 미치면 문구만 바꾸고, 구조는 유지합니다.`,
  });
  return risks;
}

function buildNextSteps(ctx: Ctx, members: Expert[]): Report['nextSteps'] {
  const owner = (dept: Dept) => teamOf(members, dept)[0]?.id ?? members[0].id;
  return [
    { when: '1주차', what: `범위 확정 + 첫 결과물 1개 제작 (${ctx.d.plays[0].tag})`, ownerId: owner('product') },
    { when: '2주차', what: `${ctx.d.kpis[0].name} 측정 시작 + 사용자 10명 피드백`, ownerId: owner('strategy') },
    { when: '3~4주차', what: `반응 좋은 문구·화면 1개만 남기고 반복 실행`, ownerId: owner('marketing') },
  ];
}

function buildReport(ctx: Ctx, a: Analysis, members: Expert[], minuted: number): Report {
  const strategies = buildStrategies(ctx, a).map((s) => ({
    ...s,
    ownerId: teamOf(members, s.dept)[0]?.id ?? members[0].id,
  }));
  const headline = `${a.audience.label}의 ‘${PAIN[a.domain]}’를 ${strategies[0].title.replace(/^첫 |^기능 |^3회 |^한 |^앱 /, '')}로 푸는 4주 실행안`;
  const parts = [
    `${a.subject}는 ${a.audience.label}에게 ${PAIN[a.domain]}를 남기는 지점에서 막힙니다.`,
    a.audience.insight,
    `이번 회의에서는 ${strategies.map((s) => `‘${s.title}’`).join(', ')} 세 가지로 좁혔습니다.`,
    a.budgetZero ? '예산 0원 조건을 반영해 돈이 드는 항목은 모두 다음 단계로 미뤘습니다.' : '',
    `판단 기준은 ${ctx.d.kpis[0].name} ${ctx.d.kpis[0].target} 하나입니다.`,
  ];
  return {
    title: `${a.subject} 실행 제안서`,
    headline,
    summary: parts.filter(Boolean).join(' '),
    strategies,
    checklist: buildChecklist(ctx, a, members),
    risks: buildRisks(ctx, a),
    nextSteps: buildNextSteps(ctx, members),
    kpis: ctx.d.kpis.slice(0, 3),
    impact: a.goal.key === 'money' || a.goal.key === 'growth' ? '매우 높음' : '높음',
    minuted,
  };
}

/** 모임 생성: 팀 소회의 → 합동 회의 → 보고서 */
export function createMeeting(topic: string, team: Expert[], participantIds?: string[]): Meeting {
  const ids = participantIds?.length ? participantIds : team.map((e) => e.id);
  const members = team.filter((e) => ids.includes(e.id));
  const safeMembers = members.length ? members : team.slice(0, 6);
  const analysis = analyzeTopic(topic);
  const d = domainInfo(analysis.domain);
  const rnd = makeRng(analysis.seed);
  const ctx: Ctx = { a: analysis, d, rnd, used: new Set() };

  const meeting: Meeting = {
    id: `m${analysis.seed.toString(16)}${Date.now().toString(16).slice(-4)}`,
    topic: analysis.topic,
    createdAt: Date.now(),
    status: 'ready',
    stage: 1,
    participants: safeMembers.map((e) => e.id),
    analysis,
    speeches: [],
    teamDrafts: [],
    report: {} as Report,
    interventions: [],
    revision: 0,
    engine: 'builtin',
  };

  const speeches: Speech[] = [];
  const drafts: TeamDraft[] = [];
  let minute = 1;
  for (const dept of DEPTS.map((x) => x.key)) {
    const teamMembers = teamOf(safeMembers, dept);
    if (!teamMembers.length) continue;
    const stage = buildTeamStage(meeting, teamMembers, dept, ctx);
    stage.forEach((s, i) => {
      s.minute = minute + i * 2;
      speeches.push(s);
    });
    minute += stage.length * 2 + 4;
    drafts.push(buildDraft(ctx, dept, teamMembers));
  }

  const joint = buildJoint(ctx, drafts, safeMembers);
  joint.forEach((l, i) => {
    speeches.push({
      id: `j${i}`,
      expertId: l.expertId,
      stage: 'joint',
      kind: l.kind,
      text: fill(l.text, analysis),
      minute: minute + i * 2,
    });
  });

  const minuted = Math.max(18, Math.round(speeches.length * 2.4 + 8));
  const report = buildReport(ctx, analysis, safeMembers, minuted);

  return { ...meeting, speeches, teamDrafts: drafts, report };
}

/** 회의 중 사용자 개입 → 2차 합동 논의 + 보고서 갱신 */
export function reviseMeeting(meeting: Meeting, text: string, team: Expert[]): Meeting {
  const { analysis, effects } = applyIntervention(meeting.analysis, text);
  const members = team.filter((e) => meeting.participants.includes(e.id));
  const d = domainInfo(analysis.domain);
  const rnd = makeRng(analysis.seed);
  const ctx: Ctx = { a: analysis, d, rnd, used: new Set() };

  const baseMinute = meeting.speeches.length ? meeting.speeches[meeting.speeches.length - 1].minute + 3 : 3;
  const rev = meeting.revision + 1;
  const newSpeeches: Speech[] = [
    {
      id: `u${rev}`,
      expertId: 'you',
      stage: 'joint',
      kind: 'user',
      text,
      minute: baseMinute,
      round: rev,
    },
    {
      id: `s${rev}`,
      expertId: 'cota',
      stage: 'joint',
      kind: 'system',
      text: `확인했습니다. ${effects.join(', ')}. 이 기준으로 다시 짜겠습니다.`,
      minute: baseMinute + 1,
      round: rev,
    },
  ];

  const drafts = meeting.teamDrafts;
  const joint = buildJoint(ctx, drafts, members);
  joint.forEach((l, i) => {
    newSpeeches.push({
      id: `r${rev}-${i}`,
      expertId: l.expertId,
      stage: 'joint',
      kind: l.kind,
      text: fill(l.text, analysis),
      minute: baseMinute + 2 + i * 2,
      round: rev,
    });
  });

  const report = buildReport(ctx, analysis, members, meeting.report.minuted + 6);
  return {
    ...meeting,
    analysis,
    speeches: [...meeting.speeches, ...newSpeeches],
    report,
    interventions: [
      ...meeting.interventions,
      { id: `i${rev}`, text, at: Date.now(), effect: effects.join(' / ') },
    ],
    revision: rev,
    status: 'done',
    stage: 3,
  };
}

/** 빠른 시작 추천 주제 */
export const SUGGESTED_TOPICS = [
  '2030 직장인 타깃 구독형 앱 기획해줘',
  '스레드 바이럴 전략 짜줘',
  '예산 0원으로 첫 수익 만드는 방법',
  '동네 카페 재방문 늘리는 전략',
  '전자책 1만 원짜리로 수익화',
];

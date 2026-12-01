import type { Expert } from '../types';
import type { LiveSession, Stage } from './types';
import type { Roster } from './director';

export interface StatusReply {
  actor: string;
  text: string;
  stage: Stage;
  chip?: string;
}

const WORK: Record<string, string> = {
  cota: '지휘실에서 전체 진행을 확인하고 있어요',
  hark: '버튼·입력·모바일 순서로 결과물을 검증하고 있어요',
  ria: '첫 화면 문구를 다듬고 있어요',
  theo: '확인할 숫자와 지표를 맞추고 있어요',
  momo: '화면 여백과 색을 조정하고 있어요',
  jun: '코드를 작성하고 미리보기를 돌리고 있어요',
};

const MEET: Record<string, string> = {
  cota: '회의를 진행하고 있어요',
  hark: '빠진 근거를 짚고 있어요',
  ria: '첫 문장을 준비하고 있어요',
  theo: '숫자 기준을 확인하고 있어요',
  momo: '화면 구조를 잡고 있어요',
  jun: '구현 방식을 정리하고 있어요',
};

export function phaseOfSession(session: LiveSession | null): 'idle' | 'meet' | 'work' {
  if (!session || session.status !== 'running') return 'idle';
  const last = [...session.messages].reverse().find((m) => m.stage);
  if (last?.stage === 'work' || last?.stage === 'review') return 'work';
  return 'meet';
}

export function activityLine(id: string, phase: 'idle' | 'meet' | 'work'): string {
  if (phase === 'work') return WORK[id] ?? '맡은 부분을 만들고 있어요';
  if (phase === 'meet') return MEET[id] ?? '회의에 참여하고 있어요';
  return '다음 지시를 기다리며 자리에 있어요';
}

const ASK = /(몇\s*명|누가|누구|뭐\s*하고|뭐해|뭐\s*해|무슨\s*일|상태|진행|어때|어떻게\s*돼|일하고|작업\s*중|바빠|한가)/;
const ACTION = /(만들|추가|바꿔|바꾸|고쳐|빼|지워|늘려|줄여|넣어|올려|작성|기획해|다시\s*실행|실행해)/;

/** "지금 몇 명이 일하고 있어?" 같은 상태 질문인지 */
export function isStatusQuestion(text: string): boolean {
  const t = text.trim();
  if (!t) return false;
  return ASK.test(t) && !ACTION.test(t);
}

export interface StatusContext {
  session: LiveSession | null;
  team: Expert[];
  roster: Roster;
  /** 특정 직원에게 물었을 때 */
  to?: string;
}

function names(team: Expert[], ids: string[]): string {
  return ids
    .map((id) => team.find((e) => e.id === id)?.name)
    .filter(Boolean)
    .join(', ');
}

/** 상태·진행 질문에 실제 값으로 답한다 (코드 변경 없음) */
export function answerStatus(text: string, ctx: StatusContext): { replies: StatusReply[]; understood: boolean } {
  const { session, team, roster, to } = ctx;
  if (!isStatusQuestion(text)) return { replies: [], understood: false };
  const phase = phaseOfSession(session);
  const ids = team.map((e) => e.id);
  const nameOf = (id: string) => team.find((e) => e.id === id)?.name ?? '직원';

  if (to && to !== roster.cota) {
    const quiet = phase === 'idle';
    return {
      replies: [
        {
          actor: to,
          text: quiet
            ? `${nameOf(to)}입니다. 지금은 ${activityLine(to, 'idle')}. 바로 시작할 일 있으면 말씀해 주세요.`
            : `${nameOf(to)}입니다. ${activityLine(to, phase)}. ${
                session ? `지금은 ‘${session.spec.title}’ 작업이라 제 몫을 먼저 끝내고 있을게요.` : ''
              }`,
          stage: phase === 'meet' ? 'meet' : 'work',
          chip: '🙋 상태 보고',
        },
      ],
      understood: true,
    };
  }

  if (/뭐\s*(만들|만들고)|무슨\s*(앱|작업)|결과물/.test(text) && session) {
    return {
      replies: [
        {
          actor: roster.cota,
          text: `지금은 ‘${session.spec.title}’(${session.spec.brand})을 만들고 있어요. ${session.versions.length}번째 버전이고 ${session.runs}번 실행했어요. 화면에서 직접 눌러보시고 고칠 점을 말해 주세요.`,
          stage: 'work',
          chip: '📄 진행 보고',
        },
      ],
      understood: true,
    };
  }

  if (phase === 'meet') {
    return {
      replies: [
        {
          actor: roster.cota,
          text: `지금 ${team.length}명 모두 대회의실에 모여 있어요. ‘${session?.spec.title ?? '새 작업'}’ 기준을 맞추는 중이고, 합의되면 바로 작업석으로 갑니다.`,
          stage: 'meet',
          chip: '🗒️ 회의 중',
        },
        { actor: roster.jun, text: '저는 구현 방식 정리하고 있어요. 끝나면 바로 코드로 넘어갑니다.', stage: 'meet' },
      ],
      understood: true,
    };
  }

  if (phase === 'work') {
    return {
      replies: [
        {
          actor: roster.cota,
          text: `지금 ${team.length}명 모두 작업 중이에요 — ${names(team, ids)}. 코타는 지휘실에서 확인하고, 하크는 결과물을 검증하고 있어요.`,
          stage: 'work',
          chip: '🛠️ 작업 현황',
        },
        { actor: roster.hark, text: '버튼·입력·모바일 폭까지 확인 중입니다. 막히는 곳은 아직 없어요.', stage: 'work' },
      ],
      understood: true,
    };
  }

  return {
    replies: [
      {
        actor: roster.cota,
        text: `지금은 ${team.length}명 모두 대기 중이에요. ${session ? `‘${session.spec.title}’ 결과물은 완성돼 있고, ` : ''}새 지시를 주시면 회의실로 바로 모입니다.`,
        stage: 'meet',
        chip: '☕ 대기 중',
      },
    ],
    understood: true,
  };
}

const NEW_TASK = /(만들|제작|기획|개발|출시|생성|써줘|구축)/;
const MODIFY = /(바꿔|바꾸|고쳐|추가|빼|지워|늘려|줄여|수정|업데이트|색|문구|폰트|로그인|검색|다시|빠르게|민트|파랑|보라|핑크)/;

/** 끝난 작업에 이어 말할 때, 새 작업을 시키는 말인지 */
export function startsNewTask(text: string): boolean {
  const t = text.trim();
  if (!t) return false;
  return NEW_TASK.test(t) && !MODIFY.test(t);
}

/** 첫 대화가 질문일 때 — 회의 대신 바로 답하는 한 줄 대본 */
export function questionBeats(text: string, team: Expert[], roster: Roster, to?: string): { actor: string; text: string; stage: Stage }[] {
  const answer = answerStatus(text, { session: null, team, roster, to });
  if (answer.understood) return answer.replies.map((r) => ({ actor: r.actor, text: r.text, stage: r.stage }));
  return [
    {
      actor: roster.cota,
      text: `지금은 ${team.length}명 모두 대기 중이에요. 만들고 싶은 것, 고치고 싶은 화면을 말씀해 주시면 회의부터 실행까지 바로 시작합니다.`,
      stage: 'meet' as Stage,
    },
  ];
}

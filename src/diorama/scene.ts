import type { Expert } from '../types';
import type { LiveSession } from '../live/types';
import { deskSpot, idleSpot, loungeSpot, meetingSpot, propOf, spot, type Spot } from './layout';

export type Mood = 'idle' | 'meet' | 'work' | 'review';

export interface GuestPerson {
  name: string;
  role: string;
}

export interface SceneAgent {
  id: string;
  name: string;
  role: string;
  color: string;
  guest: boolean;
  prop: string;
  spot: Spot;
  mood: Mood;
  speaking: boolean;
  chip?: string;
  bubble?: { text: string; at: number };
}

export interface RoamState {
  [agentId: string]: { spot: string; text?: string; at?: number };
}

export type Phase = 'idle' | 'meet' | 'work' | 'review';

export function phaseOfSession(session: LiveSession | null): Phase {
  if (!session) return 'idle';
  if (session.status !== 'running') return 'idle';
  const last = [...session.messages].reverse().find((m) => m.stage);
  const stage = last?.stage;
  if (stage === 'work') return 'work';
  if (stage === 'review') return 'review';
  return 'meet';
}

const WORK_CHIP: Record<string, string> = {
  cota: '🗂️ 지휘 중',
  hark: '🔍 검증 중',
  ria: '✍️ 문구 다듬는 중',
  theo: '📈 지표 확인 중',
  momo: '🎨 시안 조정 중',
  jun: '💻 코드 작성 중',
};

function fresh(at: number | undefined, ms: number, now: number): boolean {
  return typeof at === 'number' && now - at < ms;
}

export function buildScene(
  session: LiveSession | null,
  team: Expert[],
  guests: GuestPerson[],
  roam: RoamState = {},
  now = Date.now(),
): SceneAgent[] {
  const phase = phaseOfSession(session);
  const last = session ? [...session.messages].reverse().find((m) => m.kind !== 'system') : undefined;
  const speakingId = last && fresh(last.at, 7000, now) ? last.actor : null;

  const out: SceneAgent[] = team.map((e, i) => {
    const base = phase === 'meet' ? meetingSpot(i) : phase === 'idle' ? idleSpot(e.id, i) : deskSpot(e.id, i);
    const roamHere = phase === 'idle' ? roam[e.id] : undefined;
    const spotId = roamHere?.spot ?? base;
    const latest = session ? [...session.messages].reverse().find((m) => m.actor === e.id && m.kind !== 'system' && m.kind !== 'user') : undefined;
    const chip =
      phase === 'work' || phase === 'review'
        ? latest && fresh(latest.at, 9000, now) && latest.chip
          ? latest.chip
          : WORK_CHIP[e.id]
        : latest && fresh(latest.at, 9000, now) && latest.chip
          ? latest.chip
          : undefined;
    const bubble =
      latest && fresh(latest.at, 8000, now)
        ? { text: latest.text, at: latest.at }
        : roamHere?.text && (roamHere.at ?? 0) <= now && fresh(roamHere.at, 6000, now)
          ? { text: roamHere.text, at: roamHere.at ?? now }
          : undefined;
    return {
      id: e.id,
      name: e.name,
      role: e.role,
      color: e.color,
      guest: false,
      prop: propOf(e.id),
      spot: spot(spotId),
      mood: phase,
      speaking: speakingId === e.id,
      chip: speakingId === e.id && bubble ? bubble.text.slice(0, 18) : chip,
      bubble,
    };
  });

  guests.forEach((g, i) => {
    const id = `guest:${g.name}`;
    const spotId =
      phase === 'meet'
        ? meetingSpot(team.length + i)
        : phase === 'idle'
          ? loungeSpot(i + 1)
          : ['d5', 'd6', 'cmd-left'][i % 3];
    out.push({
      id,
      name: g.name,
      role: g.role,
      color: '#F3C24B',
      guest: true,
      prop: propOf(id, true),
      spot: spot(spotId),
      mood: phase === 'idle' ? 'idle' : phase,
      speaking: false,
      chip: '🤝 함께 참여 중',
    });
  });

  return out;
}

export interface OfficeStatus {
  text: string;
  count: string;
  tone: 'idle' | 'meet' | 'work' | 'done';
  detail: string;
}

export function officeStatus(session: LiveSession | null, agents: SceneAgent[]): OfficeStatus {
  const total = agents.length;
  if (!session) {
    const waiting = agents.filter((a) => a.mood === 'idle').length;
    return {
      text: '지휘실 정상 가동 중 — 업무 지시 대기',
      count: `대기 중 (${waiting}/${total})`,
      tone: 'idle',
      detail: '아래에 말을 걸면 회의 → 작업 → 실행까지 알아서 갑니다.',
    };
  }
  const phase = phaseOfSession(session);
  const title = session.spec.title;
  if (phase === 'meet') {
    return {
      text: '대회의실 회의 중 — 역할 나눠 논의 중',
      count: `회의 중 (${total}/${total})`,
      tone: 'meet',
      detail: `${title} · 합의되면 각자 작업석으로 이동합니다.`,
    };
  }
  if (phase === 'work' || phase === 'review') {
    const working = agents.filter((a) => a.mood === 'work' || a.mood === 'review').length;
    return {
      text: phase === 'review' ? '작업석 검증 중 — 마무리 확인' : '작업석 실행 중 — 실제 결과물 빌드',
      count: `${phase === 'review' ? '검증' : '작업'} 중 (${working}/${total})`,
      tone: 'work',
      detail: `${title} · v${session.versions.length} · 화면을 계속 고칠 수 있어요.`,
    };
  }
  return {
    text: '지휘실 정상 가동 중 — 결과물 완성',
    count: `완료 (${total}/${total})`,
    tone: 'done',
    detail: `${title} · 말을 걸면 바로 고쳐서 다시 실행합니다.`,
  };
}

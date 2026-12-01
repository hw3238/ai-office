import { useCallback, useEffect, useRef } from 'react';
import type { Expert } from '../types';
import type { AppSpec, Beat, BuildLog, LiveMessage, LiveSession, Stage } from './types';
import { applyInstruction } from './patch';
import { planPatch, patchSpec, type LlmCfg } from './llm-live';
import { makeRoster, createScript } from './director';
import { buildSpec } from './classify';
import { analyzeTopic } from '../engine/analyze';
import { DEPT_BY_KEY } from '../data/experts';
import { answerStatus, isStatusQuestion, questionBeats } from './answer';

export interface RoomOut {
  senderId: string;
  senderName: string;
  senderRole?: string;
  kind: 'host' | 'guest' | 'agent' | 'system';
  text: string;
}

interface GuestIn {
  id: string;
  senderName: string;
  senderRole?: string;
  text: string;
  createdAt: number;
}

interface Options {
  team: Expert[];
  onChange: (s: LiveSession) => void;
  post?: (items: RoomOut[]) => void;
  guests?: GuestIn[];
  online?: boolean;
  llm?: (LlmCfg & { useLlm: boolean }) | null;
}

let seq = 0;
function uid(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq}`;
}

export function createLiveSession(
  topic: string,
  team: Expert[],
  participants: string[],
  opts?: { ask?: boolean; to?: string },
): LiveSession {
  const analysis = analyzeTopic(topic);
  const spec = buildSpec(topic, analysis);
  const ids = participants.length ? participants : team.map((e) => e.id);
  const roster = makeRoster(team, ids);
  const askOnly = Boolean(opts?.ask) && isStatusQuestion(topic);
  const beats: Beat[] = askOnly
    ? questionBeats(topic, team, roster, opts?.to).map((r, i) => ({
        id: `q${i + 1}`,
        actor: r.actor,
        stage: r.stage,
        text: r.text,
        delay: 900,
      }))
    : createScript(topic, analysis, spec, roster);
  return {
    id: `live-${Date.now().toString(36)}`,
    topic: analysis.topic,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    status: 'running',
    participants: ids,
    analysis,
    spec,
    versions: [spec],
    messages: [
      {
        id: uid('m'),
        actor: 'system',
        name: '오피스',
        kind: 'system',
        text: askOnly ? `바로 답할게요 · ${analysis.subject}` : `회의를 시작합니다 · ${analysis.subject}`,
        at: Date.now(),
        stage: 'meet',
      },
    ],
    beats,
    cursor: 0,
    logs: [],
    engine: 'builtin',
    interventions: 0,
    runs: 0,
    askOnly,
  };
}

function messageOf(beat: Beat, s: LiveSession, team: Expert[]): LiveMessage {
  const e = team.find((x) => x.id === beat.actor);
  return {
    id: uid('m'),
    actor: beat.actor,
    name: e?.name ?? 'AI 직원',
    kind: beat.final ? 'final' : beat.preview ? 'preview' : beat.build ? 'build' : beat.fromUser ? 'user' : 'talk',
    text: beat.text,
    at: Date.now(),
    stage: beat.stage,
    chip: beat.chip,
    round: s.interventions,
  };
}

function mergeSpec(s: LiveSession, patch: Partial<AppSpec>): AppSpec {
  const next: AppSpec = {
    ...s.spec,
    ...patch,
    features: patch.features ? [...patch.features] : [...s.spec.features],
    items: patch.items ? [...patch.items] : [...s.spec.items],
    notes: patch.notes ? [...patch.notes] : [...s.spec.notes],
  };
  // 같은 내용이면 새 버전을 만들지 않는다
  if (JSON.stringify(next) === JSON.stringify(s.spec)) return s.spec;
  return next;
}

export function useLiveSession(session: LiveSession | null, opts: Options) {
  const { team, onChange, post, guests = [] } = opts;
  const llmRef = useRef(opts.llm);
  llmRef.current = opts.llm;
  const ref = useRef<LiveSession | null>(session);
  ref.current = session;
  const timer = useRef<number | undefined>(undefined);
  const queue = useRef<number[]>([]);
  const guestSeen = useRef<Set<string>>(new Set());
  const guestInit = useRef(false);
  const busy = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const postRef = useRef(post);
  postRef.current = post;
  const teamRef = useRef(team);
  teamRef.current = team;

  const clearTimers = () => {
    window.clearTimeout(timer.current);
    queue.current.forEach((t) => window.clearTimeout(t));
    queue.current = [];
  };

  const commit = useCallback((updater: (s: LiveSession) => LiveSession) => {
    const cur = ref.current;
    if (!cur) return;
    const next = updater(cur);
    if (next === cur) return;
    ref.current = { ...next, updatedAt: Date.now() };
    onChangeRef.current(ref.current);
  }, []);

  const say = useCallback(
    (s: LiveSession, actor: string, text: string, kind: LiveMessage['kind'], stage: LiveMessage['stage'], chip?: string) => {
      const e = teamRef.current.find((x) => x.id === actor);
      const msg: LiveMessage = {
        id: uid('m'),
        actor,
        name: e?.name ?? (actor === 'you' ? '나' : actor === 'system' ? '오피스' : '외부 참여자'),
        kind,
        text,
        at: Date.now(),
        stage,
        chip,
        round: s.interventions,
      };
      return { session: { ...s, messages: [...s.messages, msg] }, msg };
    },
    [],
  );

  const publish = useCallback((msg: LiveMessage) => {
    if (!postRef.current) return;
    if (msg.kind === 'system' || msg.kind === 'user') return;
    postRef.current([
      {
        senderId: msg.actor,
        senderName: msg.name,
        senderRole: 'AI 오피스',
        kind: 'agent',
        text: msg.text,
      },
    ]);
  }, []);

  /** 다음 대본 한 줄 재생 — 회의 → 작업 → 결과물 실행까지 자동으로 이어간다 */
  const playNext = useCallback(() => {
    const s = ref.current;
    if (!s || s.status !== 'running' || busy.current) return;
    if (s.cursor >= s.beats.length) {
      commit((cur) => ({ ...cur, status: 'done' }));
      return;
    }
    const beat = s.beats[s.cursor];
    const roster = makeRoster(teamRef.current, s.participants);
    let spec = s.spec;
    let runs = s.runs;
    const logs = [...s.logs];
    if (beat.spec) spec = mergeSpec(s, beat.spec);
    if (spec !== s.spec) {
      logs.push({ id: uid('l'), at: Date.now(), label: beat.chip ?? '코드 갱신', status: 'done', detail: `${spec.features.length}개 구성` });
    }
    if (beat.preview) {
      runs += 1;
      logs.push({ id: uid('l'), at: Date.now(), label: '샌드박스 실행', status: 'done', detail: `v${spec.notes.length + 1} · ${spec.brand}` });
    }
    if (beat.build) {
      logs.push({ id: uid('l'), at: Date.now(), label: '결과물 빌드', status: 'done', detail: `${spec.kind} · ${spec.title}` });
    }
    const msg = messageOf(beat, s, teamRef.current);
    // 작업 담당자는 실제로 대화에 참여한다
    void roster;
    const next: LiveSession = {
      ...s,
      spec,
      versions: spec !== s.spec ? [...s.versions, spec].slice(-12) : s.versions,
      messages: [...s.messages, msg],
      cursor: s.cursor + 1,
      runs,
      logs: logs.slice(-40),
      status: beat.final ? 'done' : s.status,
    };
    ref.current = { ...next, updatedAt: Date.now() };
    onChangeRef.current(ref.current);
    publish(msg);

    if (!beat.final) {
      const gap = s.beats[s.cursor + 1]?.delay ?? 1400;
      timer.current = window.setTimeout(playNext, gap);
    }
  }, [commit, publish]);

  const resume = useCallback(() => {
    const s = ref.current;
    if (!s || s.status !== 'running' || busy.current) return;
    const nextDelay = s.cursor === 0 ? 650 : s.beats[s.cursor]?.delay ?? 1300;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(playNext, nextDelay);
  }, [playNext]);

  /** 응답 대사와 설계 변경을 순서대로 재생하고, 끝나면 대본을 이어간다 */
  const runReplyFlow = useCallback(
    (base: LiveSession, replies: { actor: string; text: string; stage: Stage; chip?: string }[], nextSpec: AppSpec | null, changes: string[]) => {
      const applyAt = replies.length > 1 ? 1 : 0;
      if (!replies.length && nextSpec) {
        const next: LiveSession = {
          ...base,
          spec: nextSpec,
          versions: [...base.versions, nextSpec].slice(-12),
          runs: base.runs + 1,
          logs: ([...base.logs, { id: uid('l'), at: Date.now(), label: '요청 반영', status: 'done', detail: changes.join(' · ') }] as BuildLog[]).slice(-40),
        };
        ref.current = { ...next, updatedAt: Date.now() };
        onChangeRef.current(ref.current);
      }
      replies.forEach((r, i) => {
        const t = window.setTimeout(() => {
          const cur = ref.current;
          if (!cur) return;
          const out = say(cur, r.actor, r.text, 'talk', r.stage, r.chip);
          let next = out.session;
          if (i === applyAt && nextSpec) {
            next = {
              ...next,
              spec: nextSpec,
              versions: [...next.versions, nextSpec].slice(-12),
              runs: next.runs + 1,
              logs: ([
                ...next.logs,
                { id: uid('l'), at: Date.now(), label: '요청 반영', status: 'done', detail: changes.join(' · ') },
                { id: uid('l'), at: Date.now(), label: '샌드박스 재실행', status: 'done', detail: `v${next.versions.length}` },
              ] as BuildLog[]).slice(-40),
            };
          }
          ref.current = { ...next, updatedAt: Date.now() };
          onChangeRef.current(ref.current);
          publish(out.msg);
        }, 650 + i * 900);
        queue.current.push(t);
      });
      const after = window.setTimeout(() => {
        busy.current = false;
        const cur = ref.current;
        if (!cur) return;
        if (cur.status === 'running' && cur.cursor < cur.beats.length) {
          const gap = cur.beats[cur.cursor]?.delay ?? 1200;
          timer.current = window.setTimeout(playNext, Math.max(800, gap));
        }
      }, 650 + replies.length * 900 + 400);
      queue.current.push(after);
    },
    [playNext, publish, say],
  );

  /** 사용자 한마디 — 대본을 멈추고, 동료들이 바로 대답하고, 코드와 미리보기를 갱신한 뒤 이어간다 */
  const send = useCallback(
    (text: string, who: 'you' | 'guest' = 'you', guestName?: string, to?: string) => {
      const s = ref.current;
      const clean = text.trim();
      if (!s || !clean) return;
      busy.current = true;
      window.clearTimeout(timer.current);
      queue.current.forEach((t) => window.clearTimeout(t));
      queue.current = [];

      const roster = makeRoster(teamRef.current, s.participants);
      const rounds = s.interventions + 1;
      const target = to ? teamRef.current.find((e) => e.id === to) : undefined;
      let cur: LiveSession = { ...s, interventions: rounds, status: s.status === 'done' ? 'done' : 'running' };

      const userMsg: LiveMessage = {
        id: uid('m'),
        actor: who === 'guest' ? `guest:${guestName ?? 'guest'}` : 'you',
        name: who === 'guest' ? guestName ?? '외부 참여자' : '나',
        kind: who === 'guest' ? 'guest' : 'user',
        text: clean,
        at: Date.now(),
        stage: 'meet',
        round: rounds,
        to: target?.name,
      };
      cur = { ...cur, messages: [...cur.messages, userMsg] };
      ref.current = cur;
      onChangeRef.current(cur);

      /* 상태·진행 질문은 코드를 건드리지 않고 실제 값으로 답한다 */
      const ask = answerStatus(clean, { session: s, team: teamRef.current, roster, to: target?.id });
      if (ask.understood) {
        runReplyFlow(cur, ask.replies, null, []);
        return;
      }

      const patch = applyInstruction(s.spec, clean, roster);

      /* 특정 직원에게 직통으로 지시한 경우: 그 직원이 직접 맡아 답한다 */
      const withTarget = (replies: typeof patch.replies) => {
        if (!target) return replies;
        const lead = replies.find((r) => r.actor === roster.cota);
        const rest = replies.filter((r) => r !== lead && r.actor !== target.id);
        const line = patch.understood
          ? `${patch.changes.join(', ') || '말씀하신 부분'} — 제가 직접 맡아서 바로 반영했습니다.`
          : `${clean.slice(0, 44)}… 이 부분은 제가 먼저 확인해서 정리해 둘게요. 어느 화면부터 볼지 한 가지만 짚어주세요.`;
        return [
          {
            actor: lead?.actor ?? roster.cota,
            text: `${target.name}님에게 바로 전달했습니다.`,
            stage: 'meet' as const,
          },
          ...rest,
          {
            actor: target.id,
            text: line,
            stage: (patch.understood ? 'work' : 'meet') as Stage,
            chip: '📌 직통 지시',
          },
        ];
      };

      const replies = withTarget(patch.replies);

      const cfg = llmRef.current;
      if (cfg?.useLlm && cfg.key.trim() && who === 'you') {
        const ack = say(
          cur,
          roster.cota,
          target ? `${target.name}님에게 넘기고, 실시간 모델에도 같이 물어볼게요.` : '확인했습니다. 실시간 모델에 넘겨서 바로 반영할게요.',
          'talk',
          'meet',
          '🧠 모델 반영 중',
        );
        ref.current = { ...ack.session, updatedAt: Date.now() };
        onChangeRef.current(ref.current);
        publish(ack.msg);
        planPatch(clean, { spec: s.spec, analysis: s.analysis, topic: s.topic }, teamRef.current, {
          provider: cfg.provider,
          key: cfg.key,
          model: cfg.model,
        })
          .then((plan) => {
            const latest = ref.current;
            if (!latest) return;
            if (!plan) {
              runReplyFlow(latest, replies, patch.understood && patch.changes.length ? patch.spec : null, patch.changes);
              return;
            }
            const nextSpec = Object.keys(plan.spec).length ? patchSpec(latest.spec, plan.spec) : null;
            const planLines = plan.lines.map((l) => ({ actor: l.actor, text: l.text, stage: l.stage, chip: '🤖 모델 반영' }));
            const lines = target
              ? [
                  {
                    actor: target.id,
                    text: patch.understood
                      ? `${patch.changes.join(', ') || '말씀하신 부분'} — 제가 맡아서 반영하고, 모델 의견도 같이 볼게요.`
                      : `${target.name}입니다. 말씀 확인했고 모델 의견까지 같이 정리해 볼게요.`,
                    stage: (patch.understood ? 'work' : 'meet') as Stage,
                    chip: '📌 직통 지시',
                  },
                  ...planLines.filter((l) => l.actor !== target.id),
                ]
              : planLines;
            runReplyFlow(latest, lines, nextSpec, Object.keys(plan.spec));
          })
          .catch(() => {
            const latest = ref.current;
            if (!latest) return;
            runReplyFlow(latest, replies, patch.understood && patch.changes.length ? patch.spec : null, patch.changes);
          });
        return;
      }

      runReplyFlow(cur, replies, patch.understood && patch.changes.length ? patch.spec : null, patch.changes);
    },
    [publish, runReplyFlow, say],
  );

  /** 남은 대본을 한 번에 반영 ('빠르게 결과 보기') */
  const finishNow = useCallback(() => {
    const s = ref.current;
    if (!s) return;
    clearTimers();
    busy.current = false;
    let spec = s.spec;
    let runs = s.runs;
    const messages = [...s.messages];
    const logs: BuildLog[] = [...s.logs];
    for (let i = s.cursor; i < s.beats.length; i += 1) {
      const beat = s.beats[i];
      if (beat.spec) spec = mergeSpec({ ...s, spec }, beat.spec);
      if (beat.preview) runs += 1;
      messages.push(messageOf(beat, s, teamRef.current));
      if (beat.chip) logs.push({ id: uid('l'), at: Date.now(), label: beat.chip, status: 'done' });
    }
    const next: LiveSession = {
      ...s,
      spec,
      versions: spec !== s.spec ? [...s.versions, spec] : s.versions,
      messages,
      cursor: s.beats.length,
      runs,
      logs: logs.slice(-40),
      status: 'done',
    };
    ref.current = { ...next, updatedAt: Date.now() };
    onChangeRef.current(ref.current);
    if (post) post(messages.slice(-1).map((m) => ({ senderId: m.actor, senderName: m.name, senderRole: 'AI 오피스', kind: 'agent' as const, text: m.text })));
  }, [post]);

  const resetPreview = useCallback(() => {
    commit((s) => ({ ...s, runs: s.runs + 1 }));
  }, [commit]);

  /* 대본 재생 시작 */
  useEffect(() => {
    clearTimers();
    if (!session) return;
    if (session.status !== 'running') return;
    resume();
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id]);

  /* 화면을 떠나면 잠시 멈춤, 돌아오면 이어서 */
  useEffect(() => {
    if (!session) return;
    const onVis = () => {
      const s = ref.current;
      if (!s) return;
      if (document.hidden && s.status === 'running') {
        window.clearTimeout(timer.current);
        commit((cur) => ({ ...cur, status: 'paused' }));
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [session?.id, commit]);

  const resumePaused = useCallback(() => {
    const s = ref.current;
    if (!s) return;
    commit((cur) => ({ ...cur, status: cur.cursor >= cur.beats.length ? 'done' : 'running' }));
    window.setTimeout(() => {
      const cur = ref.current;
      if (!cur || cur.status !== 'running') return;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(playNext, 400);
    }, 30);
  }, [commit, playNext]);

  /* 처음 불러온 기록은 '이미 본 것'으로 두고, 이후 도착분만 편입한다 */
  useEffect(() => {
    guests.forEach((g) => guestSeen.current.add(g.id));
    guestInit.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* 외부 참여자 발언 → 회의 타임라인에 즉시 편입 + 동료들이 받아침 + 결과물 반영 */
  useEffect(() => {
    if (!guests.length) return;
    const fresh = guests.filter((g) => !guestSeen.current.has(g.id));
    if (!fresh.length) return;
    fresh.forEach((g) => {
      guestSeen.current.add(g.id);
      const s = ref.current;
      if (!s) return;
      const roster = makeRoster(teamRef.current, s.participants);
      const patch = applyInstruction(s.spec, g.text, roster);
      const rounds = s.interventions + 1;
      let cur: LiveSession = {
        ...s,
        interventions: rounds,
        messages: [
          ...s.messages,
          {
            id: uid('m'),
            actor: `guest:${g.senderName}`,
            name: g.senderName,
            kind: 'guest',
            text: g.text,
            at: Date.now(),
            stage: patch.understood ? 'work' : 'meet',
            round: rounds,
          },
        ],
      };
      // 외부 참여자를 우리 팀처럼 취급: 이름과 역할을 팀 목록에 남긴다
      if (!cur.logs.some((l) => l.detail === `외부 참여 ${g.senderName}`)) {
        cur = { ...cur, logs: [...cur.logs, { id: uid('l'), at: Date.now(), label: '외부 참여자 합류', status: 'done', detail: `외부 참여 ${g.senderName}` }] };
      }
      if (patch.understood && patch.changes.length) {
        cur = { ...cur, spec: patch.spec, versions: [...cur.versions, patch.spec].slice(-12), runs: cur.runs + 1 };
      }
      ref.current = cur;
      onChangeRef.current(cur);

      const replyActor = patch.understood ? roster.cota : roster.hark;
      const replyText = patch.understood
        ? `${g.senderName}님 의견 반영했습니다. ${patch.changes.join(', ')} — 제가 확인했고 바로 다시 실행할게요.`
        : `${g.senderName}님 말씀 확인했습니다. 지금 작업에 반영할 수 있게 첫 화면·색·문구 중 어디를 바꿀지 한 번만 짚어주세요.`;
      const t = window.setTimeout(() => {
        const base = ref.current;
        if (!base) return;
        const out = say(base, replyActor, replyText, 'talk', patch.understood ? 'work' : 'meet', patch.understood ? '💻 코드 반영 중' : undefined);
        let next = out.session;
        if (patch.understood && base.status === 'done') next = { ...next, runs: next.runs + 1 };
        ref.current = { ...next, updatedAt: Date.now() };
        onChangeRef.current(ref.current);
        publish(out.msg);
      }, 900);
      queue.current.push(t);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guests.map((g) => g.id).join(','), session?.id]);

  return { send, finishNow, resume: resumePaused, resetPreview, clearTimers };
}

export function expertTitle(team: Expert[], id: string): string {
  const e = team.find((x) => x.id === id);
  return e ? `${e.name} · ${DEPT_BY_KEY[e.dept].short}` : 'AI 직원';
}

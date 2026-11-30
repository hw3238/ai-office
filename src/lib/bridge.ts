import type { BridgeConfig, Expert, Meeting, Speech } from '../types';
import { DEPT_BY_KEY } from '../data/experts';

export interface BridgeHistoryItem {
  sender: string;
  text: string;
}

export interface BridgePayload {
  prompt: string;
  history: BridgeHistoryItem[];
  sender: {
    id: string;
    name: string;
    role: string;
    dept: string;
    personality: string;
    expertise: string[];
  };
  /** 참고용 부가 정보 — 계약 필드는 prompt / history / sender 입니다 */
  meeting?: { topic: string; stage: string; audience: string; goal: string };
}

export interface BridgeResult {
  ok: boolean;
  reply?: string;
  error?: string;
  hint?: string;
  elapsedMs: number;
}

export function defaultBridge(): BridgeConfig {
  return { enabled: false, url: '', token: '', timeoutMs: 15000, status: 'untested' };
}

export function senderOf(expert: Expert) {
  return {
    id: expert.id,
    name: expert.name,
    role: expert.role,
    dept: DEPT_BY_KEY[expert.dept].name,
    personality: expert.personality,
    expertise: expert.expertise,
  };
}

function persona(expert: Expert): string {
  return [
    `너는 'AI 오피스'의 AI 직원 '${expert.name}'이다.`,
    `직책: ${expert.role} / 소속: ${DEPT_BY_KEY[expert.dept].name}`,
    `성격: ${expert.personality}`,
    expert.expertise.length ? `전문 분야: ${expert.expertise.join(', ')}` : '',
    '반드시 한국어로만 답한다. 2~4문장으로 말하고, 추상적인 말 대신 숫자와 실행을 포함한다.',
    '다른 직원의 발언을 최소 한 번 언급하며 반박하거나 보완한다. 같은 말을 반복하지 않는다.',
    '설명 없이 발언 본문만 출력한다. 이름이나 따옴표로 감싸지 않는다.',
  ]
    .filter(Boolean)
    .join('\n');
}

function meetingBrief(meeting: Meeting): string {
  const a = meeting.analysis;
  return [
    `회의 주제: ${meeting.topic}`,
    `분야: ${a.domainLabel} / 목표: ${a.goal.label} / 타깃: ${a.audience.label}`,
    `조건: ${a.constraints.join(', ')}`,
    `타깃 인사이트: ${a.audience.insight}`,
  ].join('\n');
}

/** 한 번의 브릿지 호출 */
export async function callBridge(
  bridge: BridgeConfig,
  payload: BridgePayload,
  timeoutOverride?: number,
): Promise<BridgeResult> {
  const started = Date.now();
  const url = bridge.url.trim();
  if (!url) return { ok: false, error: '연결 주소가 비어 있습니다', elapsedMs: 0 };
  if (!/^https?:\/\//i.test(url)) {
    return { ok: false, error: '주소는 http:// 또는 https:// 로 시작해야 합니다', elapsedMs: 0 };
  }
  const timeout = timeoutOverride ?? bridge.timeoutMs ?? 15000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const token = bridge.token.trim();
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
      mode: 'cors',
    });
    const elapsedMs = Date.now() - started;
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      return {
        ok: false,
        error: `연결 실패 (${res.status}${body ? ` · ${body.slice(0, 90)}` : ''})`,
        elapsedMs,
      };
    }
    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    const reply =
      data && typeof data.reply === 'string'
        ? data.reply
        : data && typeof data.text === 'string'
          ? data.text
          : data && typeof data.message === 'string'
            ? data.message
            : '';
    if (!reply.trim()) {
      return { ok: false, error: '응답에 reply 값이 없습니다', elapsedMs };
    }
    return { ok: true, reply: reply.trim().slice(0, 1200), elapsedMs };
  } catch (e) {
    const elapsedMs = Date.now() - started;
    const err = e as Error;
    if (err.name === 'AbortError') {
      return { ok: false, error: '응답 시간이 초과됐습니다', elapsedMs };
    }
    return {
      ok: false,
      error: err.message || '연결하지 못했습니다',
      hint: '브라우저에서 직접 호출하는 방식이라 엔드포인트가 허용 오리진(접근 제어 허용)을 열어야 합니다.',
      elapsedMs,
    };
  } finally {
    clearTimeout(timer);
  }
}

/** 연결 테스트 (CORS 포함) */
export async function testBridge(expert: Expert, bridge: BridgeConfig): Promise<BridgeResult> {
  const payload: BridgePayload = {
    prompt: [
      persona(expert),
      '',
      '지금은 연결 테스트 상황이다. 아래 JSON 형식으로만 답해라.',
      '{"reply":"연결되었습니다"}',
    ].join('\n'),
    history: [],
    sender: senderOf(expert),
  };
  return callBridge(bridge, payload, Math.min(bridge.timeoutMs || 15000, 12000));
}

function historyOf(speeches: Speech[], upTo: number, team: Expert[]): BridgeHistoryItem[] {
  return speeches
    .slice(0, upTo)
    .filter((s) => s.kind !== 'system')
    .slice(-10)
    .map((s) => {
      if (s.expertId === 'you') return { sender: '사용자', text: s.text };
      const e = team.find((x) => x.id === s.expertId);
      return { sender: e?.name ?? 'AI 직원', text: s.text };
    });
}

export interface BridgeRunResult {
  turns: { speechId: string; text: string }[];
  status: Record<string, 'ok' | 'fail'>;
  errors: Record<string, string>;
}

/** 외부 AI 직원의 발언을 실제 엔드포인트에서 받아온다. 실패분은 내장 발언을 그대로 둔다. */
export async function collectBridgeTurns(meeting: Meeting, team: Expert[]): Promise<BridgeRunResult> {
  const externals = team.filter(
    (e) => meeting.participants.includes(e.id) && e.bridge?.enabled && e.bridge.url.trim().length > 0,
  );
  const result: BridgeRunResult = { turns: [], status: {}, errors: {} };
  if (!externals.length) return result;

  await Promise.all(
    externals.map(async (expert) => {
      const own = meeting.speeches
        .map((s, i) => ({ s, i }))
        .filter(({ s }) => s.expertId === expert.id && s.kind !== 'system');
      const teamTurn = own.find(({ s }) => s.stage === 'team' && s.kind === 'draft') ?? own.find(({ s }) => s.stage === 'team');
      const jointTurn = [...own].reverse().find(({ s }) => s.stage === 'joint');

      const stages: { entry: { s: Speech; i: number }; stageLabel: string }[] = [];
      if (teamTurn) {
        stages.push({ entry: teamTurn, stageLabel: `${DEPT_BY_KEY[expert.dept].name} 팀 내부 소회의` });
      }
      if (jointTurn && jointTurn.s.id !== teamTurn?.s.id) {
        stages.push({ entry: jointTurn, stageLabel: '전체 합동 회의' });
      }

      let failed = false;
      for (const { entry, stageLabel } of stages) {
        const payload: BridgePayload = {
          prompt: [
            persona(expert),
            '',
            meetingBrief(meeting),
            `지금 단계: ${stageLabel}`,
            stageLabel.includes('소회의')
              ? '지금은 우리 팀끼리 초안을 만드는 단계다. 네 전문 분야 관점에서 핵심 제안과 근거를 말해라.'
              : '지금은 팀 대표들이 모인 합동 회의다. 다른 팀 발언을 반영해 결론을 좁히는 발언을 해라.',
            '아래 JSON 형식으로만 답해라.',
            '{"reply":"발언 내용"}',
          ].join('\n'),
          history: historyOf(meeting.speeches, entry.i, team),
          sender: senderOf(expert),
          meeting: {
            topic: meeting.topic,
            stage: stageLabel,
            audience: meeting.analysis.audience.label,
            goal: meeting.analysis.goal.label,
          },
        };
        const res = await callBridge(expert.bridge!, payload);
        if (res.ok && res.reply) {
          result.turns.push({ speechId: entry.s.id, text: res.reply });
        } else {
          failed = true;
          result.errors[expert.id] = res.error ?? '연결 실패';
          break;
        }
      }
      result.status[expert.id] = failed ? 'fail' : 'ok';
    }),
  );

  return result;
}

/** 브릿지 응답을 회의에 반영 (실패한 직원은 기존 내장 발언 유지) */
export function mergeBridgeTurns(meeting: Meeting, result: BridgeRunResult): Meeting {
  const map = new Map(result.turns.map((t) => [t.speechId, t.text]));
  const speeches = meeting.speeches.map((s) =>
    map.has(s.id) ? { ...s, text: map.get(s.id) as string, via: 'bridge' as const } : s,
  );
  const anyOk = Object.values(result.status).includes('ok');
  return {
    ...meeting,
    speeches,
    engine: anyOk ? 'bridge' : meeting.engine,
    bridgeStatus: { ...(meeting.bridgeStatus ?? {}), ...result.status },
  };
}

export function externalExperts(team: Expert[], participants: string[]): Expert[] {
  return team.filter(
    (e) => participants.includes(e.id) && e.bridge?.enabled && (e.bridge.url ?? '').trim().length > 0,
  );
}

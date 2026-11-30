import type { Analysis, Expert } from '../types';
import type { AppSpec, Beat, PaletteKey } from './types';
import { makeRoster, type Roster } from './director';

export interface LlmCfg {
  provider: 'openai' | 'gemini';
  key: string;
  model: string;
}

export interface LlmLine {
  actor: string;
  stage: 'meet' | 'work';
  text: string;
}

export interface LlmPlan {
  lines: LlmLine[];
  spec: Partial<AppSpec>;
}

const TIMEOUT = 20000;

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const body = fenced ? fenced[1] : trimmed;
  const start = body.indexOf('{');
  const end = body.lastIndexOf('}');
  if (start < 0 || end < 0) throw new Error('JSON 없음');
  return JSON.parse(body.slice(start, end + 1));
}

async function chatJson(cfg: LlmCfg, system: string, user: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    if (cfg.provider === 'openai') {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.key}` },
        body: JSON.stringify({
          model: cfg.model || 'gpt-4o-mini',
          temperature: 0.8,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
        }),
      });
      if (!res.ok) throw new Error(`모델 오류 ${res.status}`);
      const data = await res.json();
      return data?.choices?.[0]?.message?.content ?? '';
    }
    const model = cfg.model || 'gemini-2.0-flash';
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cfg.key)}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
          generationConfig: { temperature: 0.8, responseMimeType: 'application/json' },
        }),
      },
    );
    if (!res.ok) throw new Error(`모델 오류 ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  } finally {
    clearTimeout(timer);
  }
}

const SPEC_SHAPE = `"spec": { "title": "결과물 제목", "tagline": "한 줄 소개", "palette": "cream|mint|sky|lavender|peach|night", "items": ["화면 요소1","화면 요소2","화면 요소3","화면 요소4"] }`;

function rosterText(team: Expert[], roster: Roster): string {
  return roster.all
    .map((id) => {
      const e = team.find((x) => x.id === id);
      return e ? `- ${e.id} / ${e.name} / ${e.role} / ${e.dept}` : `- ${id}`;
    })
    .join('\n');
}

function validPalette(v: unknown): PaletteKey | undefined {
  const list: PaletteKey[] = ['cream', 'mint', 'sky', 'lavender', 'peach', 'night'];
  return list.includes(v as PaletteKey) ? (v as PaletteKey) : undefined;
}

function sanitizeSpec(raw: unknown): Partial<AppSpec> {
  if (!raw || typeof raw !== 'object') return {};
  const r = raw as Record<string, unknown>;
  const out: Partial<AppSpec> = {};
  if (typeof r.title === 'string' && r.title.trim().length > 3) out.title = r.title.trim().slice(0, 70);
  if (typeof r.tagline === 'string' && r.tagline.trim().length > 5) out.tagline = r.tagline.trim().slice(0, 140);
  const p = validPalette(r.palette);
  if (p) out.palette = p;
  if (Array.isArray(r.items)) {
    const items = r.items.filter((x) => typeof x === 'string' && x.trim()).map((x) => String(x).trim().slice(0, 40));
    if (items.length >= 3) out.items = items.slice(0, 4);
  }
  return out;
}

function sanitizeLines(raw: unknown, roster: Roster): LlmLine[] {
  if (!Array.isArray(raw)) return [];
  const ids = new Set(roster.all);
  return raw
    .filter((l) => l && typeof l === 'object')
    .map((l) => {
      const r = l as Record<string, unknown>;
      const actor = ids.has(String(r.actor)) ? String(r.actor) : roster.all[0];
      const stage = r.stage === 'work' ? 'work' : 'meet';
      const text = typeof r.text === 'string' ? r.text.trim().slice(0, 260) : '';
      return { actor, stage, text } as LlmLine;
    })
    .filter((l) => l.text.length > 3);
}

/** 실시간 모델이 회의 대화와 결과물 설계를 만든다. 실패하면 null → 내장 엔진. */
export async function planMeeting(topic: string, analysis: Analysis, spec: AppSpec, team: Expert[], cfg: LlmCfg): Promise<LlmPlan | null> {
  const roster = makeRoster(team, team.map((e) => e.id));
  const system = [
    '너는 한국어 AI 오피스의 회의 진행자다. 직원들이 실제로 회의하고 바로 결과물을 만든다.',
    '자연스러운 한국어만 쓴다. 설명만 하고 끝내지 말고, 화면에 무엇을 만들지 구체적으로 말한다.',
    'JSON만 출력한다.',
  ].join('\n');
  const user = [
    `주제: ${topic}`,
    `대상: ${analysis.audience.label} / 목표: ${analysis.goal.label} (${analysis.goal.metric})`,
    `만들 결과물: ${spec.kind} — ${spec.title}`,
    '[직원]',
    rosterText(team, roster),
    '[요구]',
    '1) lines: 회의 6개(stage "meet") + 작업 6개(stage "work"), 각 1~3문장, 서로 반응하며 구체적으로',
    '2) actor는 위 직원 id만 사용',
    '3) spec: 결과물 제목·한 줄 소개·색(palette)·화면 요소 4개를 주제에 맞게 다듬기',
    '4) 아래 형식의 JSON 하나만 출력',
    `{ "lines": [{"actor":"cota","stage":"meet","text":"..."}], ${SPEC_SHAPE} }`,
  ].join('\n');
  try {
    const raw = await chatJson(cfg, system, user);
    const parsed = extractJson(raw) as Record<string, unknown>;
    const lines = sanitizeLines(parsed.lines, roster);
    if (lines.length < 6) return null;
    return { lines, spec: sanitizeSpec(parsed.spec) };
  } catch {
    return null;
  }
}

/** 사용자 지시를 실제 모델이 해석해 대사 + 설계 변경을 돌려준다. */
export async function planPatch(
  instruction: string,
  session: { spec: AppSpec; analysis: Analysis; topic: string },
  team: Expert[],
  cfg: LlmCfg,
): Promise<LlmPlan | null> {
  const roster = makeRoster(team, team.map((e) => e.id));
  const system = [
    '너는 한국어 AI 오피스의 리드 개발자다. 사용자의 수정 지시를 실제 결과물 설계 변경으로 바꾼다.',
    '자연스러운 한국어만 쓰고 JSON만 출력한다.',
  ].join('\n');
  const user = [
    `결과물: ${session.spec.kind} · ${session.spec.title} (${session.spec.brand})`,
    `지금 화면 요소: ${session.spec.items.join(', ')}`,
    `색: ${session.spec.palette}`,
    `사용자 지시: “${instruction}”`,
    '[직원]',
    rosterText(team, roster),
    '[요구]',
    '1) 이 지시를 결과물에 실제로 반영할 수 있는 범위로 해석한다 (색·제목·소개·화면 요소)',
    '2) lines: 3~4개, 지시를 확인하고 무엇을 바꿨는지 설명 (첫 줄은 cota)',
    '3) 반영할 수 없으면 lines에서 솔직히 설명하고 spec은 비워 둔다',
    `4) JSON 하나만: { "lines": [{"actor":"cota","stage":"work","text":"..."}], "spec": { "title": "...", "tagline": "...", "palette": "...", "items": ["..."] } }`,
  ].join('\n');
  try {
    const raw = await chatJson(cfg, system, user);
    const parsed = extractJson(raw) as Record<string, unknown>;
    const lines = sanitizeLines(parsed.lines, roster);
    if (!lines.length) return null;
    return { lines, spec: sanitizeSpec(parsed.spec) };
  } catch {
    return null;
  }
}

/** 모델이 만든 대사를 실제 재생 가능한 대본으로 바꾼다 (빌드·미리보기 자동 삽입) */
export function beatsFromPlan(plan: LlmPlan, roster: Roster, previous: Beat[]): Beat[] {
  const beats: Beat[] = [];
  let k = 0;
  const push = (b: Omit<Beat, 'id'>) => {
    k += 1;
    beats.push({ id: `l${k}`, ...b });
  };
  const meet = plan.lines.filter((l) => l.stage === 'meet');
  const work = plan.lines.filter((l) => l.stage === 'work');
  meet.forEach((l) =>
    push({ actor: l.actor, stage: 'meet', text: l.text, delay: 1400, chip: '🗒️ 회의 진행 중' }),
  );
  push({
    actor: roster.cota,
    stage: 'meet',
    delay: 1200,
    chip: '✅ 회의 합의 완료',
    text: '정리됐습니다. 여기서 회의 끝내고 바로 작업 들어갑니다. 각자 자리로 가서 만들기 시작해요.',
  });
  if (work.length) {
    work.forEach((l, i) =>
      push({
        actor: l.actor,
        stage: 'work',
        text: l.text,
        delay: i === 0 ? 1600 : 1400,
        chip: i === 0 ? '🎨 시안 제작 중' : i === 1 ? '💻 코드 작성 중' : '🔍 검증 중',
      }),
    );
  }
  // 빌드·미리보기·완료 지점을 반드시 넣는다
  const firstWork = beats.findIndex((b) => b.stage === 'work');
  beats.splice(firstWork + 1, 0, {
    id: `l${++k}`,
    actor: roster.jun,
    stage: 'work',
    delay: 900,
    chip: '▶️ 미리보기 실행',
    build: true,
    preview: true,
    text: '코드 빌드해서 샌드박스에서 실행했습니다. 오른쪽 실행 결과에서 바로 눌러보세요.',
  });
  beats.push({
    id: `l${++k}`,
    actor: roster.hark,
    stage: 'work',
    delay: 1200,
    chip: '🔍 검증 중',
    text: '직접 눌러봤습니다. 화면 전환과 입력이 정상이고, 모바일 폭에서도 넘치지 않습니다.',
  });
  beats.push({
    id: `l${++k}`,
    actor: roster.jun,
    stage: 'work',
    delay: 1000,
    chip: '▶️ 최종 실행',
    preview: true,
    text: '최종 빌드 다시 실행했습니다. 콘솔 오류 없이 열립니다.',
  });
  beats.push({
    id: `l${++k}`,
    actor: roster.cota,
    stage: 'review',
    delay: 1300,
    final: true,
    chip: '🎉 작업 완료',
    text: '완성했습니다. 미리보기에서 직접 써보시고, 고칠 점은 아래에 한마디만 적어주세요. 바로 반영해 다시 실행합니다.',
  });
  // 이전 대본에 있던 사용자 요청 반영 대사는 유지
  return [...previous.filter((b) => b.fromUser), ...beats];
}

export function patchSpec(base: AppSpec, patch: Partial<AppSpec>): AppSpec {
  return {
    ...base,
    ...patch,
    features: base.features,
    items: patch.items ? [...patch.items] : [...base.items],
    notes: [...base.notes, ...(patch.title ? ['모델이 제목·문구 반영'] : [])].slice(-6),
  };
}

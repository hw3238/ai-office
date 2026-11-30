import type { Dept, Expert, Meeting, Report, Speech } from '../types';
import { createMeeting } from './meeting';

export interface LLMConfig {
  provider: 'openai' | 'gemini';
  key: string;
  model: string;
}

const SHAPE = `{
  "headline": "한 줄 결론 (30자 이내)",
  "summary": "3~5문장 요약",
  "strategies": [{"title": "전략명", "desc": "실행 설명 2문장", "why": "근거 수치 포함 1문장", "dept": "strategy|marketing|product"}],
  "checklist": [{"dept": "strategy|marketing|product", "text": "오늘 바로 할 수 있는 행동"}],
  "risks": [{"title": "리스크", "level": "높음|보통|낮음", "why": "발생 이유", "fix": "대응책"}],
  "nextSteps": [{"when": "1주차", "what": "할 일"}],
  "kpis": [{"name": "지표명", "target": "목표 수치"}],
  "speeches": [{"expertId": "직원 id", "stage": "team|joint", "text": "발언"}]
}`;

function systemPrompt(team: Expert[]): string {
  const roster = team
    .map((e) => `- ${e.id} / ${e.name} / ${e.role} / ${e.dept} / 성격: ${e.personality} / 전문: ${e.expertise.join(', ')}`)
    .join('\n');
  return [
    '너는 한국어 전용 AI 오피스의 회의 진행자다.',
    '아래 직원들이 실제 회사처럼 1단계 팀 내부 회의와 2단계 전체 합동 회의를 한다.',
    '반드시 자연스러운 한국어만 사용하고, 영어 약어·영문 라벨을 쓰지 않는다.',
    '발언은 서로 반박·보완하며 구체적인 숫자와 실행 순서를 포함한다.',
    '결과는 반드시 지정한 JSON 형식만 출력한다.',
    '',
    '[직원 명단]',
    roster,
    '',
    '[JSON 형식]',
    SHAPE,
  ].join('\n');
}

function userPrompt(topic: string): string {
  return [
    `회의 주제: ${topic}`,
    '요구사항:',
    '1) 팀 내부 회의 발언 8~12개 (stage: "team")',
    '2) 합동 회의 발언 6~8개 (stage: "joint")',
    '3) 실행 체크리스트는 부서별 3개씩 총 9개',
    '4) 전략은 정확히 3개, 리스크는 3개, 다음 단계 3개, 지표 3개',
    '5) 모든 문장은 한국어, 실제로 실행 가능한 수준으로 구체적으로',
  ].join('\n');
}

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const body = fenced ? fenced[1] : trimmed;
  const start = body.indexOf('{');
  const end = body.lastIndexOf('}');
  if (start < 0 || end < 0) throw new Error('응답에서 결과를 찾지 못했습니다');
  return JSON.parse(body.slice(start, end + 1));
}

async function callOpenAI(cfg: LLMConfig, topic: string, team: Expert[]): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.key}` },
    body: JSON.stringify({
      model: cfg.model || 'gpt-4o-mini',
      temperature: 0.7,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt(team) },
        { role: 'user', content: userPrompt(topic) },
      ],
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`모델 응답 오류 (${res.status})${detail ? `: ${detail.slice(0, 120)}` : ''}`);
  }
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? '';
}

async function callGemini(cfg: LLMConfig, topic: string, team: Expert[]): Promise<string> {
  const model = cfg.model || 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cfg.key)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt(team) }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt(topic) }] }],
      generationConfig: { temperature: 0.7, responseMimeType: 'application/json' },
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`모델 응답 오류 (${res.status})${detail ? `: ${detail.slice(0, 120)}` : ''}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

const DEPT_SET: Dept[] = ['strategy', 'marketing', 'product'];
function asDept(v: unknown): Dept {
  return DEPT_SET.includes(v as Dept) ? (v as Dept) : 'strategy';
}

const TIMEOUT = 60000;

/** 실제 LLM으로 회의를 돌린다. 실패하면 오류를 던져 호출부가 내장 엔진으로 되돌린다. */
export async function createMeetingWithLLM(topic: string, team: Expert[], cfg: LLMConfig): Promise<Meeting> {
  const base = createMeeting(topic, team);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  let raw = '';
  try {
    raw =
      cfg.provider === 'openai'
        ? await callOpenAI(cfg, topic, team)
        : await callGemini(cfg, topic, team);
  } finally {
    clearTimeout(timer);
  }
  const parsed = extractJson(raw) as Record<string, unknown>;
  if (!parsed || typeof parsed !== 'object') throw new Error('결과 형식이 올바르지 않습니다');

  const validIds = new Set(team.map((e) => e.id));
  const speeches: Speech[] = Array.isArray(parsed.speeches)
    ? (parsed.speeches as Record<string, unknown>[])
        .filter((s) => typeof s?.text === 'string' && s.text.trim().length > 1)
        .map((s, i) => {
          const expertId = validIds.has(String(s.expertId)) ? String(s.expertId) : team[i % team.length].id;
          const expert = team.find((e) => e.id === expertId)!;
          return {
            id: `llm-${i}`,
            expertId,
            stage: s.stage === 'joint' ? 'joint' : 'team',
            dept: expert.dept,
            kind: s.stage === 'joint' ? 'support' : 'proposal',
            text: String(s.text).trim().slice(0, 400),
            minute: 1 + i * 2,
          } as Speech;
        })
    : [];

  const report = parsed as unknown as Record<string, unknown>;
  const strategies = Array.isArray(report.strategies) ? (report.strategies as Record<string, unknown>[]) : [];
  const checklist = Array.isArray(report.checklist) ? (report.checklist as Record<string, unknown>[]) : [];
  const risks = Array.isArray(report.risks) ? (report.risks as Record<string, unknown>[]) : [];
  const nextSteps = Array.isArray(report.nextSteps) ? (report.nextSteps as Record<string, unknown>[]) : [];
  const kpis = Array.isArray(report.kpis) ? (report.kpis as Record<string, unknown>[]) : [];

  if (!strategies.length || !checklist.length) throw new Error('결과에 전략이나 체크리스트가 없습니다');

  const toOwner = (dept: Dept) => team.find((e) => e.dept === dept)?.id ?? team[0].id;
  const llmReport: Report = {
    ...base.report,
    headline: typeof report.headline === 'string' ? report.headline : base.report.headline,
    summary: typeof report.summary === 'string' ? report.summary : base.report.summary,
    strategies: strategies.slice(0, 3).map((s, i) => {
      const dept = asDept(s.dept);
      return {
        title: String(s.title ?? '').slice(0, 80) || base.report.strategies[i]?.title || '실행 전략',
        desc: String(s.desc ?? '').slice(0, 400),
        why: String(s.why ?? '').slice(0, 300),
        dept,
        ownerId: toOwner(dept),
      };
    }),
    checklist: checklist.slice(0, 12).map((c, i) => {
      const dept = asDept(c.dept);
      return {
        id: `llm-c${i + 1}`,
        dept,
        text: String(c.text ?? '').slice(0, 160),
        ownerId: toOwner(dept),
        done: false,
      };
    }),
    risks: risks.slice(0, 4).map((r) => ({
      title: String(r.title ?? '').slice(0, 60),
      level: r.level === '높음' || r.level === '낮음' ? (r.level as '높음' | '낮음') : '보통',
      why: String(r.why ?? '').slice(0, 300),
      fix: String(r.fix ?? '').slice(0, 300),
    })),
    nextSteps: nextSteps.slice(0, 4).map((s) => ({
      when: String(s.when ?? '').slice(0, 20),
      what: String(s.what ?? '').slice(0, 160),
      ownerId: team[0].id,
    })),
    kpis: kpis.slice(0, 3).map((k) => ({
      name: String(k.name ?? '').slice(0, 40),
      target: String(k.target ?? '').slice(0, 40),
    })),
  };

  if (!speeches.length) speeches.push(...base.speeches);

  return {
    ...base,
    speeches,
    report: llmReport,
    engine: 'llm',
  };
}

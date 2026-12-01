export type Dept = 'strategy' | 'marketing' | 'product';

export type Domain =
  | 'app'
  | 'content'
  | 'commerce'
  | 'education'
  | 'finance'
  | 'offline'
  | 'game'
  | 'brand'
  | 'general';

/** 외부 AI 브릿지 연결 설정 (REST/웹훅) */
export interface BridgeConfig {
  enabled: boolean;
  url: string;
  token: string;
  timeoutMs: number;
  status: 'untested' | 'ok' | 'fail';
  lastChecked?: number;
  lastError?: string;
  lastReply?: string;
}

export interface Expert {
  id: string;
  name: string;
  role: string;
  dept: Dept;
  personality: string;
  traits: string[];
  expertise: string[];
  color: string;
  /** 생성된 캐릭터 이미지 경로 (기본 팀) */
  avatar?: string;
  /** 직접 만든 직원의 아바타 글자 */
  glyph?: string;
  custom?: boolean;
  /** 외부 AI 브릿지 설정 (없으면 내장 에이전트) */
  bridge?: BridgeConfig;
}

export interface DeptInfo {
  key: Dept;
  name: string;
  short: string;
  motto: string;
  color: string;
}

export type GoalKey = 'money' | 'growth' | 'launch' | 'brand' | 'efficiency';

export interface Analysis {
  topic: string;
  subject: string;
  domain: Domain;
  domainLabel: string;
  audience: { label: string; insight: string; channel: string };
  goal: { key: GoalKey; label: string; metric: string };
  constraints: string[];
  budgetZero: boolean;
  solo: boolean;
  timeframe: string;
  keywords: string[];
  seed: number;
}

export type SpeechKind = 'proposal' | 'challenge' | 'support' | 'draft' | 'summary' | 'user' | 'system';

export interface Speech {
  id: string;
  expertId: string;
  stage: 'team' | 'joint';
  dept?: Dept;
  kind: SpeechKind;
  text: string;
  /** 회의 시작 기준 경과 분 (표시용) */
  minute: number;
  round?: number;
  /** 외부 AI 브릿지에서 받은 실제 응답 */
  via?: 'bridge';
}

export interface TeamDraft {
  dept: Dept;
  leadId: string;
  title: string;
  points: string[];
  quote: string;
}

export interface Strategy {
  title: string;
  desc: string;
  why: string;
  dept: Dept;
  ownerId: string;
}

export interface ChecklistItem {
  id: string;
  dept: Dept;
  text: string;
  ownerId: string;
  done: boolean;
}

export interface Risk {
  title: string;
  level: '높음' | '보통' | '낮음';
  why: string;
  fix: string;
}

export interface Report {
  title: string;
  headline: string;
  summary: string;
  strategies: Strategy[];
  checklist: ChecklistItem[];
  risks: Risk[];
  nextSteps: { when: string; what: string; ownerId: string }[];
  kpis: { name: string; target: string }[];
  impact: '매우 높음' | '높음' | '보통';
  minuted: number;
}

export interface Intervention {
  id: string;
  text: string;
  at: number;
  effect: string;
}

export type MeetingStatus = 'ready' | 'running' | 'done';

export interface Meeting {
  id: string;
  topic: string;
  createdAt: number;
  status: MeetingStatus;
  stage: 1 | 2 | 3;
  participants: string[];
  analysis: Analysis;
  speeches: Speech[];
  teamDrafts: TeamDraft[];
  report: Report;
  interventions: Intervention[];
  revision: number;
  engine: 'builtin' | 'llm' | 'bridge';
  /** 외부 AI 직원의 연결 상태 */
  bridgeStatus?: Record<string, 'pending' | 'ok' | 'fail'>;
}

export interface LLMSettings {
  provider: 'openai' | 'gemini';
  key: string;
  model: string;
  useLlm: boolean;
}

export interface AppState {
  version: number;
  userName: string;
  roomId: string;
  team: Expert[];
  /** 예전 회의 기록 (호환용) */
  meetings: Meeting[];
  /** 실시간 회의 → 작업 → 실행 세션 */
  sessions: import('./live/types').LiveSession[];
  llm: LLMSettings;
  seenIntro: boolean;
  /** 수다모드 — 대기 중 직원들이 라운지에서 수다를 떨고 돌아다닌다 */
  chatter: boolean;
}

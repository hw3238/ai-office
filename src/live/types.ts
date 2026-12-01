import type { Analysis } from '../types';

/** 결과물 종류 */
export type ArtifactKind = 'webapp' | 'doc' | 'design';

/** 앱 종류 — 주제를 분석해 고른다 */
export type AppKind =
  | 'landing'
  | 'dashboard'
  | 'calculator'
  | 'timer'
  | 'todo'
  | 'quiz'
  | 'game'
  | 'form'
  | 'shop'
  | 'budget';

export type PaletteKey = 'cream' | 'mint' | 'sky' | 'lavender' | 'peach' | 'night';

export interface Palette {
  key: PaletteKey;
  name: string;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  primary: string;
  primary2: string;
  onPrimary: string;
  line: string;
  soft: string;
}

export const PALETTES: Record<PaletteKey, Palette> = {
  cream: {
    key: 'cream',
    name: '크림 베이지',
    bg: '#FBF7F0',
    surface: '#FFFFFF',
    ink: '#2C2839',
    muted: '#8A8578',
    primary: '#E8895B',
    primary2: '#F6B36B',
    onPrimary: '#FFFFFF',
    line: '#EFE6D9',
    soft: '#FDF2E7',
  },
  mint: {
    key: 'mint',
    name: '민트',
    bg: '#F4FBF8',
    surface: '#FFFFFF',
    ink: '#22302C',
    muted: '#798B85',
    primary: '#2FB894',
    primary2: '#6ED6B8',
    onPrimary: '#FFFFFF',
    line: '#DDEFE8',
    soft: '#E7F8F1',
  },
  sky: {
    key: 'sky',
    name: '스카이 블루',
    bg: '#F4F9FF',
    surface: '#FFFFFF',
    ink: '#22303F',
    muted: '#77889A',
    primary: '#3E8FE0',
    primary2: '#7FBEFF',
    onPrimary: '#FFFFFF',
    line: '#E1ECF8',
    soft: '#EAF4FF',
  },
  lavender: {
    key: 'lavender',
    name: '라벤더',
    bg: '#F8F6FF',
    surface: '#FFFFFF',
    ink: '#2D2842',
    muted: '#837C99',
    primary: '#7C68E8',
    primary2: '#B3A4FF',
    onPrimary: '#FFFFFF',
    line: '#E9E4FA',
    soft: '#F0ECFF',
  },
  peach: {
    key: 'peach',
    name: '피치',
    bg: '#FFF8F5',
    surface: '#FFFFFF',
    ink: '#3A2A28',
    muted: '#96817C',
    primary: '#F0795F',
    primary2: '#FFB199',
    onPrimary: '#FFFFFF',
    line: '#F7E4DD',
    soft: '#FFEEE8',
  },
  night: {
    key: 'night',
    name: '나이트',
    bg: '#171A23',
    surface: '#20242F',
    ink: '#F3F1EC',
    muted: '#9AA0AE',
    primary: '#7EC8FF',
    primary2: '#B9A6FF',
    onPrimary: '#13202B',
    line: '#2E3341',
    soft: '#252B38',
  },
};

/** 실제 결과물을 만드는 데 쓰이는 설계도. 이 값을 바꾸면 코드가 다시 생성된다. */
export interface AppSpec {
  kind: AppKind;
  brand: string;
  title: string;
  tagline: string;
  audience: string;
  palette: PaletteKey;
  /** 실제 구현된 기능 키 (hero, pricing, auth, search, share ...) */
  features: string[];
  /** 부제·섹션 문구 (주제 기반) */
  items: string[];
  /** 사용자 요청으로 추가된 업데이트 노트 */
  notes: string[];
  /** 글자 크기 배율 */
  scale: number;
}

export type Stage = 'meet' | 'work' | 'review';

export interface Beat {
  id: string;
  actor: string;
  stage: Stage;
  text: string;
  /** 다음 대사까지의 간격(ms) — 실시간 채팅 리듬 */
  delay: number;
  /** 이 대사 직후 반영할 설계 변경 */
  spec?: Partial<AppSpec>;
  /** 결과물을 만들기 시작하는 지점 */
  build?: boolean;
  /** 미리보기 실행 지점 */
  preview?: boolean;
  /** 완료 지점 */
  final?: boolean;
  /** 화면에 표시할 작업 칩 */
  chip?: string;
  /** 사용자 개입으로 생긴 대사 */
  fromUser?: boolean;
}

export interface LiveMessage {
  id: string;
  /** 직원 id, 'you', 'guest', 'system' */
  actor: string;
  name: string;
  kind: 'talk' | 'user' | 'system' | 'build' | 'preview' | 'final' | 'guest';
  text: string;
  at: number;
  stage?: Stage;
  chip?: string;
  round?: number;
  /** 1:1 직통 지시를 받은 직원 이름 */
  to?: string;
}

export interface BuildLog {
  id: string;
  at: number;
  label: string;
  status: 'doing' | 'done' | 'fail';
  detail?: string;
}

export interface LiveSession {
  id: string;
  topic: string;
  createdAt: number;
  updatedAt: number;
  status: 'running' | 'paused' | 'done';
  participants: string[];
  analysis: Analysis;
  spec: AppSpec;
  /** 버전별 설계도 (마지막이 현재) */
  versions: AppSpec[];
  messages: LiveMessage[];
  beats: Beat[];
  cursor: number;
  logs: BuildLog[];
  engine: 'builtin' | 'llm';
  /** 사용자가 넣은 지시 수 */
  interventions: number;
  /** 결과물이 실제로 실행된 횟수 */
  runs: number;
  /** 상태·진행 질문에 답한 대화형 세션 (결과물 없음) */
  askOnly?: boolean;
}

export interface AgentActivity {
  mode: 'idle' | 'meet' | 'work' | 'talk';
  chip?: string;
  speaking?: boolean;
}

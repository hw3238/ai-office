import type { AppState } from './types';
import { DEFAULT_TEAM } from './data/experts';
import { makeRoomId } from './lib/room';

export const STORAGE_KEY = 'ai-office.state.v2';
export const LEGACY_KEY = 'ai-office.state.v1';
export const APP_VERSION = '1.1.0';
export const WEB_URL = 'https://hw3238.github.io/ai-office/';
export const APK_URL = 'https://hw3238.github.io/ai-office/releases/ai-office.apk';
export const VERSION_URL = 'https://hw3238.github.io/ai-office/version.json';
export const VERSION_JS_URL = 'https://hw3238.github.io/ai-office/version.js';

export function initialState(): AppState {
  return {
    version: 2,
    userName: '현우',
    roomId: makeRoomId(),
    team: DEFAULT_TEAM,
    meetings: [],
    sessions: [],
    llm: { provider: 'openai', key: '', model: '', useLlm: false },
    seenIntro: false,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_KEY);
    if (!raw) return initialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = initialState();
    const team = Array.isArray(parsed.team) && parsed.team.length ? parsed.team : base.team;
    const merged = team.map((e) => {
      const def = DEFAULT_TEAM.find((d) => d.id === e.id);
      return def ? { ...e, avatar: def.avatar, role: e.role || def.role, dept: e.dept || def.dept } : e;
    });
    return {
      ...base,
      ...parsed,
      roomId: parsed.roomId || base.roomId,
      team: merged,
      meetings: Array.isArray(parsed.meetings) ? parsed.meetings : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      llm: { ...base.llm, ...(parsed.llm ?? {}) },
    };
  } catch {
    return initialState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* 저장 공간이 없으면 조용히 넘어간다 */
  }
}

export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

export function newId(prefix: string): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

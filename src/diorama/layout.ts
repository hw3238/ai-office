/**
 * 디오라마 오피스 좌표계 — `public/office-diorama.png`(1331×1142) 위의 %
 * 캐릭터는 발끝 좌표(x, y)에 서고, 화면에서는 그 점을 기준으로 위로 그려진다.
 */

export type ZoneKey = 'meeting' | 'desks' | 'command' | 'coffee' | 'lounge';

export interface ZoneBox {
  key: ZoneKey;
  label: string;
  icon: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** 좁은 화면에서는 라벨을 감춘다 */
  quiet?: boolean;
}

/** 이미지 위 구역 — 점선 테두리 + 라벨 */
export const ZONES: ZoneBox[] = [
  { key: 'meeting', label: '대회의실', icon: '🏛️', x: 5.4, y: 28.2, w: 25.6, h: 38.4 },
  { key: 'desks', label: '작업석', icon: '🖥️', x: 32.4, y: 24.6, w: 35.6, h: 34.2, quiet: true },
  { key: 'command', label: '코타 지휘실', icon: '👑', x: 33.2, y: 62.4, w: 31.4, h: 24.4 },
  { key: 'coffee', label: '커피바', icon: '☕', x: 21.6, y: 6.4, w: 30.2, h: 20.4, quiet: true },
  { key: 'lounge', label: '수다 라운지', icon: '☕', x: 66.4, y: 29.6, w: 29.4, h: 32.4 },
];

export interface Spot {
  id: string;
  zone: ZoneKey;
  x: number;
  y: number;
  /** 모니터 앞 작업석 */
  desk?: boolean;
}

const seat = (id: string, zone: ZoneKey, x: number, y: number, desk = false): Spot => ({ id, zone, x, y, desk });

export const SPOTS: Record<string, Spot> = Object.fromEntries(
  [
    /* 대회의실 — 타원 테이블 좌우 2석씩 + 상석·하석 */
    seat('m1', 'meeting', 11.6, 38.4),
    seat('m2', 'meeting', 11.6, 57.4),
    seat('m3', 'meeting', 28.6, 39.4),
    seat('m4', 'meeting', 28.6, 58.4),
    seat('m5', 'meeting', 19.4, 32.4),
    seat('m6', 'meeting', 19.8, 65.4),
    seat('m7', 'meeting', 15.4, 66.4),
    seat('m8', 'meeting', 25.2, 66.4),

    /* 작업석 — 모니터 의자 4 + 통로 2 */
    seat('d1', 'desks', 44.4, 44.2, true),
    seat('d2', 'desks', 62, 44.2, true),
    seat('d3', 'desks', 44.4, 57.4, true),
    seat('d4', 'desks', 62, 57.4, true),
    seat('d5', 'desks', 53.2, 44.2),
    seat('d6', 'desks', 53.2, 57.4),

    /* 지휘실 — 큰 데스크 */
    seat('cmd', 'command', 48, 78.4),
    seat('cmd-side', 'command', 56.4, 77.4),
    seat('cmd-left', 'command', 39.6, 77.6),

    /* 커피바 앞 */
    seat('c1', 'coffee', 26.4, 28.6),
    seat('c2', 'coffee', 32, 29.2),
    seat('c3', 'coffee', 37.6, 29.4),
    seat('c4', 'coffee', 43.2, 29.4),

    /* 수다 라운지 */
    seat('l1', 'lounge', 70.6, 43.4),
    seat('l2', 'lounge', 79.4, 42.4),
    seat('l3', 'lounge', 70.8, 55.2),
    seat('l4', 'lounge', 79.6, 54.4),
    seat('l5', 'lounge', 86.2, 50.4),
    seat('l6', 'lounge', 77.4, 61.4),
    seat('l7', 'lounge', 88.8, 59.4),
  ].map((s) => [s.id, s]),
);

export const MEETING_SEATS = ['m5', 'm1', 'm2', 'm3', 'm4', 'm6', 'm7', 'm8'];
export const DESK_SEATS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'];
export const LOUNGE_SEATS = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7'];
export const COFFEE_SEATS = ['c1', 'c2', 'c3', 'c4'];

/** 역할별 자리 — 지휘실은 팀장 코타, 나머지는 모니터 앞 */
const ROLE_SPOT: Record<string, string> = {
  cota: 'cmd',
  hark: 'd5',
  ria: 'd3',
  theo: 'd4',
  momo: 'd1',
  jun: 'd2',
};

/** 아무 일이 없을 때의 자리 — 라운지·커피바에 섞여 있다 */
const IDLE_SPOT: Record<string, string> = {
  cota: 'cmd',
  hark: 'd3',
  ria: 'l1',
  theo: 'c2',
  momo: 'd1',
  jun: 'd2',
};

/** 전문 분야별 소품 아이콘 */
const PROP: Record<string, string> = {
  cota: '👑',
  hark: '🔍',
  ria: '✍️',
  theo: '📈',
  momo: '🎨',
  jun: '💻',
};

export function propOf(id: string, guest = false): string {
  if (guest) return '✨';
  return PROP[id] ?? '🧩';
}

export function meetingSpot(i: number): string {
  return MEETING_SEATS[i % MEETING_SEATS.length];
}

export function deskSpot(id: string, i: number): string {
  return ROLE_SPOT[id] ?? DESK_SEATS[i % DESK_SEATS.length];
}

export function idleSpot(id: string, i: number): string {
  return IDLE_SPOT[id] ?? ['c1', 'l1', 'd5', 'c3', 'l4', 'd6'][i % 6];
}

export function loungeSpot(i: number): string {
  return LOUNGE_SEATS[i % LOUNGE_SEATS.length];
}

export function coffeeSpot(i: number): string {
  return COFFEE_SEATS[i % COFFEE_SEATS.length];
}

/** 두 구역 사이를 걸어갈 때 지나는 바닥 동선 */
const VIA: Record<string, [number, number][]> = {
  'meeting>desks': [[33.4, 61.4]],
  'desks>meeting': [[33.4, 61.4]],
  'meeting>command': [[33.4, 65.4]],
  'command>meeting': [[33.4, 65.4]],
  'meeting>coffee': [[33.4, 56], [39, 31]],
  'coffee>meeting': [[39, 31], [33.4, 56]],
  'meeting>lounge': [[33.4, 62], [55, 69.6], [67.4, 57]].map((p) => [p[0], p[1]] as [number, number]),
  'lounge>meeting': [[67.4, 57], [55, 69.6], [33.4, 62]].map((p) => [p[0], p[1]] as [number, number]),
  'desks>lounge': [[66.4, 55.4]],
  'lounge>desks': [[66.4, 55.4]],
  'desks>coffee': [[50, 31]],
  'coffee>desks': [[50, 31]],
  'command>lounge': [[55.4, 69.4], [67.4, 57]],
  'lounge>command': [[67.4, 57], [55.4, 69.4]],
  'command>coffee': [[45.4, 60.4], [48, 31]],
  'coffee>command': [[48, 31], [45.4, 60.4]],
  'command>desks': [[52, 66.4]],
  'desks>command': [[52, 66.4]],
  'coffee>lounge': [[52, 33], [67.4, 43]],
  'lounge>coffee': [[67.4, 43], [52, 33]],
};

export interface Point {
  x: number;
  y: number;
}

/** 같은 구역이면 곧장, 다른 구역이면 바닥 동선을 거쳐 걷는다 */
export function routeBetween(from: Spot, to: Spot): Point[] {
  if (from.id === to.id) return [{ x: to.x, y: to.y }];
  const via = from.zone === to.zone ? [] : (VIA[`${from.zone}>${to.zone}`] ?? []);
  return [...via.map(([x, y]) => ({ x, y })), { x: to.x, y: to.y }];
}

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, (a.y - b.y) * 1.16);
}

/** 걷는 시간(ms) — 거리에 비례, 너무 짧거나 길지 않게 */
export function walkMs(from: Point, to: Point): number {
  return Math.round(Math.max(420, Math.min(1900, distance(from, to) * 26)));
}

export function totalRouteMs(from: Spot, to: Spot): number {
  let prev: Point = from;
  let ms = 0;
  for (const p of routeBetween(from, to)) {
    ms += walkMs(prev, p);
    prev = p;
  }
  return ms;
}

export function zoneOf(spotId: string): ZoneKey {
  return SPOTS[spotId]?.zone ?? 'desks';
}

export function spot(spotId: string): Spot {
  return SPOTS[spotId] ?? SPOTS.d1;
}

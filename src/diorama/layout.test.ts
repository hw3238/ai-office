import { describe, expect, it } from 'vitest';
import {
  COFFEE_SEATS,
  DESK_SEATS,
  LOUNGE_SEATS,
  MEETING_SEATS,
  SPOTS,
  ZONES,
  coffeeSpot,
  deskSpot,
  idleSpot,
  loungeSpot,
  meetingSpot,
  routeBetween,
  spot,
  walkMs,
  zoneOf,
} from './layout';

const teamIds = ['cota', 'hark', 'ria', 'theo', 'momo', 'jun'];

describe('디오라마 구역', () => {
  it('필수 구역 라벨을 모두 갖는다', () => {
    const labels = ZONES.map((z) => z.label);
    expect(labels).toContain('대회의실');
    expect(labels).toContain('코타 지휘실');
    expect(labels).toContain('수다 라운지');
  });

  it('구역 좌표가 0~100% 안에 있다', () => {
    for (const z of ZONES) {
      expect(z.x).toBeGreaterThan(0);
      expect(z.y).toBeGreaterThan(0);
      expect(z.x + z.w).toBeLessThanOrEqual(100);
      expect(z.y + z.h).toBeLessThanOrEqual(100);
    }
  });

  it('모든 자리가 0~100% 안에 있고 겹치지 않는다', () => {
    const seen = new Set<string>();
    for (const s of Object.values(SPOTS)) {
      expect(s.x).toBeGreaterThan(0);
      expect(s.x).toBeLessThan(100);
      expect(s.y).toBeGreaterThan(0);
      expect(s.y).toBeLessThan(100);
      const key = `${s.x},${s.y}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);
    }
  });

  it('구역별 자리 수가 팀 인원을 감당한다', () => {
    expect(MEETING_SEATS.length).toBeGreaterThanOrEqual(6);
    expect(DESK_SEATS.length).toBeGreaterThanOrEqual(4);
    expect(LOUNGE_SEATS.length).toBeGreaterThanOrEqual(4);
    expect(COFFEE_SEATS.length).toBeGreaterThanOrEqual(2);
    expect(MEETING_SEATS.every((id) => zoneOf(id) === 'meeting')).toBe(true);
  });

  it('6명 모두 역할별 작업석·대기 자리를 갖는다', () => {
    teamIds.forEach((id, i) => {
      expect(zoneOf(deskSpot(id, i))).toBeTruthy();
      expect(zoneOf(idleSpot(id, i))).toBeTruthy();
      expect(zoneOf(meetingSpot(i))).toBe('meeting');
      expect(zoneOf(loungeSpot(i))).toBe('lounge');
      expect(zoneOf(coffeeSpot(i))).toBe('coffee');
    });
    expect(zoneOf(deskSpot('cota', 0))).toBe('command');
    expect(zoneOf(deskSpot('jun', 0))).toBe('desks');
  });

  it('먼 구역으로 갈 때는 바닥 동선을 거친다', () => {
    const route = routeBetween(spot('l1'), spot('m1'));
    expect(route.length).toBeGreaterThan(1);
    const last = route[route.length - 1];
    expect(last).toEqual({ x: spot('m1').x, y: spot('m1').y });
  });

  it('같은 구역 안에서는 곧장 간다', () => {
    const route = routeBetween(spot('l1'), spot('l3'));
    expect(route).toHaveLength(1);
  });

  it('거리에 따라 걷는 시간이 늘어난다', () => {
    const near = walkMs({ x: 10, y: 10 }, { x: 12, y: 10 });
    const far = walkMs({ x: 10, y: 10 }, { x: 70, y: 60 });
    expect(near).toBeGreaterThanOrEqual(420);
    expect(far).toBeGreaterThan(near);
  });
});

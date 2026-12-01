import { describe, expect, it } from 'vitest';
import { DEFAULT_TEAM } from '../data/experts';
import { createLiveSession } from '../live/useLiveSession';
import type { LiveSession } from '../live/types';
import { buildScene, officeStatus, phaseOfSession } from './scene';

const ids = DEFAULT_TEAM.map((e) => e.id);

function sessionAt(stage: 'meet' | 'work' | 'review' | 'done'): LiveSession {
  const s = createLiveSession('랜딩페이지 만들어줘', DEFAULT_TEAM, ids);
  if (stage === 'meet') return s;
  if (stage === 'done') return { ...s, status: 'done' };
  return {
    ...s,
    messages: [
      ...s.messages,
      { id: 'x1', actor: 'cota', name: '코타', kind: 'talk', text: '작업 들어갑니다', at: Date.now(), stage: stage === 'review' ? 'review' : 'work' },
    ],
  };
}

describe('오피스 장면', () => {
  it('아무 작업이 없으면 6명이 각자 대기 자리에 있다', () => {
    const scene = buildScene(null, DEFAULT_TEAM, []);
    expect(scene).toHaveLength(6);
    expect(scene.every((a) => a.mood === 'idle')).toBe(true);
    expect(new Set(scene.map((a) => a.spot.id)).size).toBe(6);
  });

  it('회의 중에는 모두 대회의실에 모인다', () => {
    const session = sessionAt('meet');
    expect(phaseOfSession(session)).toBe('meet');
    const scene = buildScene(session, DEFAULT_TEAM, []);
    expect(scene.every((a) => a.mood === 'meet')).toBe(true);
    expect(scene.every((a) => a.spot.zone === 'meeting')).toBe(true);
  });

  it('합의 후에는 각자 작업석으로 이동한다', () => {
    const scene = buildScene(sessionAt('work'), DEFAULT_TEAM, []);
    expect(scene.every((a) => a.mood === 'work')).toBe(true);
    const cota = scene.find((a) => a.id === 'cota');
    const jun = scene.find((a) => a.id === 'jun');
    expect(cota?.spot.zone).toBe('command');
    expect(jun?.spot.zone).toBe('desks');
    expect(scene.filter((a) => a.chip).length).toBeGreaterThan(0);
  });

  it('외부 참여자는 노란 후광 캐릭터로 팀에 합류한다', () => {
    const scene = buildScene(sessionAt('meet'), DEFAULT_TEAM, [{ name: '민지', role: '외부 동료' }]);
    const guest = scene.find((a) => a.id === 'guest:민지');
    expect(guest?.guest).toBe(true);
    expect(guest?.prop).toBe('✨');
    expect(guest?.spot.zone).toBe('meeting');
  });

  it('수다모드 자리 이동은 대기 중일 때만 반영된다', () => {
    const roam = { cota: { spot: 'l2', text: '커피 한 잔 하실 분~', at: Date.now() } };
    const idle = buildScene(null, DEFAULT_TEAM, [], roam);
    expect(idle.find((a) => a.id === 'cota')?.spot.id).toBe('l2');
    expect(idle.find((a) => a.id === 'cota')?.bubble?.text).toContain('커피');
    const working = buildScene(sessionAt('work'), DEFAULT_TEAM, [], roam);
    expect(working.find((a) => a.id === 'cota')?.spot.id).not.toBe('l2');
  });

  it('상태 바 문구가 단계마다 달라진다', () => {
    const idle = officeStatus(null, buildScene(null, DEFAULT_TEAM, []));
    expect(idle.text).toContain('지휘실 정상 가동 중');
    expect(idle.count).toBe('대기 중 (6/6)');

    const meet = officeStatus(sessionAt('meet'), buildScene(sessionAt('meet'), DEFAULT_TEAM, []));
    expect(meet.text).toContain('대회의실 회의 중');
    expect(meet.count).toBe('회의 중 (6/6)');

    const work = officeStatus(sessionAt('work'), buildScene(sessionAt('work'), DEFAULT_TEAM, []));
    expect(work.text).toContain('작업석 실행 중');
    expect(work.count).toContain('6/6');

    const done = officeStatus(sessionAt('done'), buildScene(sessionAt('done'), DEFAULT_TEAM, []));
    expect(done.text).toContain('결과물 완성');
  });
});

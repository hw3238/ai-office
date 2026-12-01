import { describe, expect, it } from 'vitest';
import { DEFAULT_TEAM } from '../data/experts';
import { createLiveSession } from './useLiveSession';
import { makeRoster } from './director';
import { answerStatus, isStatusQuestion, questionBeats, startsNewTask } from './answer';

const ids = DEFAULT_TEAM.map((e) => e.id);
const roster = makeRoster(DEFAULT_TEAM, ids);

describe('상태 질문 답변', () => {
  it('상태·진행 질문을 알아본다', () => {
    expect(isStatusQuestion('지금 몇 명이 일하고 있어?')).toBe(true);
    expect(isStatusQuestion('뭐 하고 있어?')).toBe(true);
    expect(isStatusQuestion('회의 진행 어때?')).toBe(true);
    expect(isStatusQuestion('로그인 폼 추가해')).toBe(false);
    expect(isStatusQuestion('버튼 색을 민트색으로 바꿔')).toBe(false);
    expect(isStatusQuestion('랜딩페이지 만들어줘')).toBe(false);
  });

  it('작업 중이면 실제 인원과 역할로 답한다', () => {
    const s = createLiveSession('랜딩페이지 만들어줘', DEFAULT_TEAM, ids);
    const work = {
      ...s,
      messages: [...s.messages, { id: 'x', actor: 'jun', name: '준', kind: 'talk' as const, text: '코드 작성 중', at: Date.now(), stage: 'work' as const }],
    };
    const out = answerStatus('지금 몇 명이 일하고 있어?', { session: work, team: DEFAULT_TEAM, roster });
    expect(out.understood).toBe(true);
    expect(out.replies[0].text).toContain('6명');
    expect(out.replies[0].text).toContain('코타');
    expect(out.replies.length).toBeGreaterThan(1);
  });

  it('대기 중이면 대기 상태를 알려준다', () => {
    const out = answerStatus('지금 뭐 하고 있어?', { session: null, team: DEFAULT_TEAM, roster });
    expect(out.understood).toBe(true);
    expect(out.replies[0].text).toContain('대기');
  });

  it('특정 직원에게 물으면 그 직원이 자기 일을 말한다', () => {
    const s = createLiveSession('랜딩페이지 만들어줘', DEFAULT_TEAM, ids);
    const out = answerStatus('뭐 하고 있어?', { session: s, team: DEFAULT_TEAM, roster, to: 'momo' });
    expect(out.replies[0].actor).toBe('momo');
    expect(out.replies[0].text).toContain('모모');
  });

  it('끝난 작업 뒤 새 앱 요청은 새 작업으로 본다', () => {
    expect(startsNewTask('가계부 앱 만들어줘')).toBe(true);
    expect(startsNewTask('랜딩페이지 새로 기획해줘')).toBe(true);
    expect(startsNewTask('버튼 색을 민트색으로 바꿔')).toBe(false);
    expect(startsNewTask('로그인 폼도 추가해')).toBe(false);
    expect(startsNewTask('지금 몇 명이 일하고 있어?')).toBe(false);
  });

  it('첫 대화가 질문이면 회의 대본 대신 답변만 만든다', () => {
    const beats = questionBeats('지금 몇 명이 일하고 있어?', DEFAULT_TEAM, roster);
    expect(beats.length).toBeGreaterThan(0);
    expect(beats[0].text).toContain('6명');
    expect(beats.some((b) => b.text.includes('만들'))).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';
import { analyzeTopic, applyIntervention, detectAudience, detectDomain } from './analyze';
import { createMeeting, reviseMeeting } from './meeting';
import { DEFAULT_TEAM } from '../data/experts';

describe('주제 분석', () => {
  it('분야를 알아낸다', () => {
    expect(detectDomain('2030 직장인 타깃 구독형 앱 기획해줘')).toBe('app');
    expect(detectDomain('스레드 바이럴 전략 짜줘')).toBe('content');
    expect(detectDomain('전자책 1만 원짜리로 수익화')).toBe('education');
    expect(detectDomain('동네 카페 재방문 늘리는 방법')).toBe('offline');
    expect(detectDomain('비트겟 자동매매 개선')).toBe('finance');
    expect(detectDomain('그냥 좋은 아이디어')).toBe('general');
  });

  it('타깃을 알아낸다', () => {
    expect(detectAudience('2030 직장인을 위한 앱')?.label).toBe('2030 직장인');
    expect(detectAudience('10대 대상 게임')?.label).toBe('10대');
    expect(detectAudience('별 내용 없음')).toBeNull();
  });

  it('주제 문장에서 명령형을 걷어낸다', () => {
    const a = analyzeTopic('2030 직장인 타깃 구독형 앱 기획해줘');
    expect(a.subject).toBe('2030 직장인 타깃 구독형 앱');
    expect(a.topic).toContain('기획해줘');
  });

  it('예산 0원 조건을 잡아낸다', () => {
    const a = analyzeTopic('예산 0원으로 첫 수익 만드는 방법');
    expect(a.budgetZero).toBe(true);
    expect(a.constraints).toContain('예산 0원');
  });

  it('같은 주제는 같은 결과 (결정적)', () => {
    const a = createMeeting('스레드 바이럴 전략 짜줘', DEFAULT_TEAM);
    const b = createMeeting('스레드 바이럴 전략 짜줘', DEFAULT_TEAM);
    expect(a.speeches.map((s) => s.text)).toEqual(b.speeches.map((s) => s.text));
    expect(a.report.title).toBe(b.report.title);
  });
});

describe('회의 생성', () => {
  const meeting = createMeeting('2030 직장인 타깃 구독형 앱 기획해줘', DEFAULT_TEAM);

  it('2단계 회의 발언이 모두 있다', () => {
    expect(meeting.speeches.filter((s) => s.stage === 'team').length).toBeGreaterThanOrEqual(6);
    expect(meeting.speeches.filter((s) => s.stage === 'joint').length).toBeGreaterThanOrEqual(5);
    expect(meeting.teamDrafts.length).toBe(3);
  });

  it('팀 초안이 부서별로 만들어진다', () => {
    const depts = meeting.teamDrafts.map((d) => d.dept);
    expect(depts).toEqual(['strategy', 'marketing', 'product']);
    meeting.teamDrafts.forEach((d) => expect(d.points.length).toBeGreaterThanOrEqual(2));
  });

  it('보고서에 요약·전략 3·체크리스트·리스크가 있다', () => {
    const r = meeting.report;
    expect(r.summary.length).toBeGreaterThan(30);
    expect(r.strategies).toHaveLength(3);
    expect(r.strategies.every((s) => s.title.length > 5)).toBe(true);
    expect(r.checklist).toHaveLength(9);
    expect(r.risks.length).toBeGreaterThanOrEqual(3);
    expect(r.kpis.length).toBeGreaterThanOrEqual(2);
    expect(r.nextSteps).toHaveLength(3);
  });

  it('체크리스트 담당자는 실제 참여 직원이다', () => {
    const ids = new Set(meeting.participants);
    meeting.report.checklist.forEach((c) => expect(ids.has(c.ownerId)).toBe(true));
  });

  it('발언은 한국어 중심이고 비어 있지 않다', () => {
    for (const s of meeting.speeches) {
      expect(s.text.trim().length).toBeGreaterThan(10);
      const korean = (s.text.match(/[가-힣]/g) ?? []).length;
      expect(korean).toBeGreaterThan(10);
    }
  });

  it('참여 직원을 줄이면 그 팀 발언이 줄어든다', () => {
    const only = createMeeting('앱 기획', DEFAULT_TEAM, ['cota', 'ria', 'momo']);
    expect(only.participants).toHaveLength(3);
    expect(only.teamDrafts.map((d) => d.dept).sort()).toEqual(['marketing', 'product', 'strategy']);
    expect(only.speeches.length).toBeLessThan(meeting.speeches.length);
  });
});

describe('회의 중 개입', () => {
  const base = createMeeting('2030 직장인 타깃 구독형 앱 기획해줘', DEFAULT_TEAM);

  it('예산 0원 요청을 반영해 다시 정리한다', () => {
    const next = reviseMeeting(base, '예산은 0원으로 줄여줘', DEFAULT_TEAM);
    expect(next.analysis.budgetZero).toBe(true);
    expect(next.interventions).toHaveLength(1);
    expect(next.revision).toBe(1);
    expect(next.speeches.length).toBeGreaterThan(base.speeches.length);
    const userMsg = next.speeches.find((s) => s.kind === 'user');
    expect(userMsg?.text).toBe('예산은 0원으로 줄여줘');
    expect(next.status).toBe('done');
  });

  it('타깃 변경 요청이 분석에 반영된다', () => {
    const { analysis } = applyIntervention(base.analysis, '타깃을 10대로 바꿔줘');
    expect(analysis.audience.label).toBe('10대');
  });

  it('개입 후 보고서 체크리스트는 그대로 9개를 유지한다', () => {
    const next = reviseMeeting(base, '더 구체적으로 알려줘', DEFAULT_TEAM);
    expect(next.report.checklist).toHaveLength(9);
    expect(next.report.strategies).toHaveLength(3);
  });
});

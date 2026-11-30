import { describe, expect, it } from 'vitest';
import { analyzeTopic } from '../engine/analyze';
import { DEFAULT_TEAM } from '../data/experts';
import { buildSpec, detectAppKind, fileNameOf, KIND_LABEL } from './classify';
import { buildApp } from './builder';
import { applyInstruction } from './patch';
import { createScript, makeRoster } from './director';
import { PALETTES, type AppSpec } from './types';

const roster = makeRoster(DEFAULT_TEAM, DEFAULT_TEAM.map((e) => e.id));

function specOf(topic: string): AppSpec {
  return buildSpec(topic, analyzeTopic(topic));
}

describe('주제 분석 → 앱 종류', () => {
  it('랜딩·대시보드·계산기·타이머·게임을 구분한다', () => {
    expect(detectAppKind('2030 직장인 구독 앱 랜딩페이지 만들어줘')).toBe('landing');
    expect(detectAppKind('코인 시세 대시보드 만들어줘')).toBe('dashboard');
    expect(detectAppKind('이자 계산기 만들어줘')).toBe('calculator');
    expect(detectAppKind('뽀모도로 타이머 앱')).toBe('timer');
    expect(detectAppKind('기억력 미니게임 만들어줘')).toBe('game');
    expect(detectAppKind('가계부 앱 만들어줘')).toBe('budget');
    expect(detectAppKind('동네 카페 예약 신청서 만들어줘')).toBe('form');
  });

  it('같은 주제는 항상 같은 브랜드·제목이 나온다', () => {
    const a = specOf('2030 직장인 구독 앱 랜딩페이지 만들어줘');
    const b = specOf('2030 직장인 구독 앱 랜딩페이지 만들어줘');
    expect(a.brand).toBe(b.brand);
    expect(a.title).toBe(b.title);
    expect(a.title.length).toBeGreaterThan(4);
  });
});

describe('실제 동작하는 결과물 코드 생성', () => {
  it('종류별 결과물이 모두 완전한 HTML로 생성된다', () => {
    const topics = [
      '2030 직장인 구독 앱 랜딩페이지 만들어줘',
      '코인 시세 대시보드 만들어줘',
      '이자 계산기 만들어줘',
      '뽀모도로 타이머 만들어줘',
      '할 일 앱 만들어줘',
      '진단 퀴즈 만들어줘',
      '기억력 미니게임 만들어줘',
      '동네 카페 예약 신청서 만들어줘',
      '과일 쇼핑몰 만들어줘',
      '가계부 앱 만들어줘',
    ];
    for (const topic of topics) {
      const spec = specOf(topic);
      const html = buildApp(spec);
      expect(html.startsWith('<!doctype html>')).toBe(true);
      expect(html).toContain(`data-app-kind="${spec.kind}"`);
      expect(html).toContain('lang="ko"');
      expect(html).toContain('<script>');
      expect(html.length).toBeGreaterThan(6000);
      expect(html.match(/id="themeToggle"/g)?.length).toBe(1);
      expect(fileNameOf(spec).endsWith('.html')).toBe(true);
    }
  });

  it('주제 문구가 실제 화면 제목에 들어간다', () => {
    const spec = specOf('2030 직장인 구독 앱 랜딩페이지 만들어줘');
    const html = buildApp(spec);
    expect(html).toContain(spec.title.slice(0, 8));
    expect(html).toContain(spec.brand);
  });

  it('종류별 실제 기능 코드가 들어 있다', () => {
    const calc = buildApp(specOf('이자 계산기 만들어줘'));
    expect(calc).toContain('data-key="="');
    expect(calc).toContain('function calc(');
    const timer = buildApp(specOf('뽀모도로 타이머 만들어줘'));
    expect(timer).toContain('setInterval(tick, 1000)');
    expect(timer).toContain('data-min="25"');
    const game = buildApp(specOf('기억력 미니게임 만들어줘'));
    expect(game).toContain('icons.concat(icons)');
    expect(game).toContain('function flip(');
    const dashboard = buildApp(specOf('코인 시세 대시보드 만들어줘'));
    expect(dashboard).toContain('id="lineChart"');
    expect(dashboard).toContain('function drawChart(');
  });

  it('사용자 지시로 색을 바꾸면 코드의 팔레트도 바뀐다', () => {
    const spec = specOf('2030 직장인 구독 앱 랜딩페이지 만들어줘');
    const res = applyInstruction(spec, '버튼 색을 민트색으로 바꿔', roster);
    expect(res.understood).toBe(true);
    expect(res.spec.palette).toBe('mint');
    expect(res.rerun).toBe(true);
    const html = buildApp(res.spec);
    expect(html).toContain(`data-palette="mint"`);
    expect(html.toUpperCase()).toContain(PALETTES.mint.primary.toUpperCase());
  });

  it('로그인 폼 추가 지시가 실제 로그인 모달을 만든다', () => {
    const spec = specOf('할 일 앱 만들어줘');
    const res = applyInstruction(spec, '로그인 폼도 추가해', roster);
    expect(res.spec.features).toContain('auth');
    const html = buildApp(res.spec);
    expect(html).toContain('id="authModal"');
    expect(html).toContain('id="authForm"');
    expect(html).toContain('로그인했어요');
  });

  it('가격 섹션 제거 지시가 실제로 섹션을 뺀다', () => {
    const spec = specOf('2030 직장인 구독 앱 랜딩페이지 만들어줘');
    expect(spec.features).toContain('pricing');
    const res = applyInstruction(spec, '가격 섹션은 빼줘', roster);
    expect(res.spec.features).not.toContain('pricing');
    const html = buildApp(res.spec);
    expect(html).not.toContain('id="pricing"');
  });

  it('모르는 지시는 이해했다고 우기지 않는다', () => {
    const spec = specOf('가계부 앱 만들어줘');
    const res = applyInstruction(spec, '음 그거 좀 더 있어 보이게', roster);
    expect(res.understood).toBe(false);
    expect(res.replies[0].text.length).toBeGreaterThan(10);
  });
});

describe('실시간 대본', () => {
  it('회의 → 작업 → 최종 실행 순서로 이어지고 마지막이 완료다', () => {
    const spec = specOf('3분 안에 끝나는 기억력 미니게임 만들어줘');
    const beats = createScript('3분 안에 끝나는 기억력 미니게임 만들어줘', analyzeTopic('3분 안에 끝나는 기억력 미니게임 만들어줘'), spec, roster);
    const stages = beats.map((b) => b.stage);
    expect(stages[0]).toBe('meet');
    expect(stages).toContain('work');
    expect(stages.lastIndexOf('meet')).toBeLessThan(stages.indexOf('work'));
    expect(beats.filter((b) => b.preview).length).toBeGreaterThanOrEqual(2);
    expect(beats[beats.length - 1].final).toBe(true);
    const ids = new Set(DEFAULT_TEAM.map((e) => e.id));
    beats.forEach((b) => expect(ids.has(b.actor)).toBe(true));
    beats.forEach((b) => expect(b.delay).toBeGreaterThanOrEqual(650));
    expect(KIND_LABEL[spec.kind]).toBe('미니게임');
  });
});

import { afterEach, describe, expect, it, vi } from 'vitest';
import { analyzeTopic } from '../engine/analyze';
import { DEFAULT_TEAM } from '../data/experts';
import { buildSpec } from './classify';
import { makeRoster } from './director';
import { beatsFromPlan, patchSpec, planMeeting, type LlmPlan } from './llm-live';

const roster = makeRoster(DEFAULT_TEAM, DEFAULT_TEAM.map((e) => e.id));
const spec = buildSpec('2030 직장인 구독 앱 랜딩페이지 만들어줘', analyzeTopic('2030 직장인 구독 앱 랜딩페이지 만들어줘'));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('실시간 모델 연동', () => {
  it('모델 대사를 빌드·미리보기·완료가 포함된 대본으로 바꾼다', () => {
    const plan: LlmPlan = {
      lines: [
        { actor: 'cota', stage: 'meet', text: '회의 시작합니다. 이번엔 실제로 만듭니다.' },
        { actor: 'hark', stage: 'meet', text: '첫 화면 기준부터 확인하죠.' },
        { actor: 'momo', stage: 'meet', text: '구조는 세 덩어리로 갑니다.' },
        { actor: 'jun', stage: 'work', text: '코드 작성 시작합니다.' },
        { actor: 'ria', stage: 'work', text: '문구는 한 줄로 줄였습니다.' },
      ],
      spec: { palette: 'mint' },
    };
    const beats = beatsFromPlan(plan, roster, []);
    expect(beats.filter((b) => b.preview).length).toBeGreaterThanOrEqual(2);
    expect(beats.some((b) => b.build)).toBe(true);
    expect(beats[beats.length - 1].final).toBe(true);
    expect(beats[0].stage).toBe('meet');
    expect(beats.map((b) => b.stage)).toContain('work');
  });

  it('설계 변경은 기능 목록을 유지하고 노트를 남긴다', () => {
    const next = patchSpec(spec, { title: '새 제목', palette: 'lavender', items: ['가', '나', '다'] });
    expect(next.title).toBe('새 제목');
    expect(next.palette).toBe('lavender');
    expect(next.items).toEqual(['가', '나', '다']);
    expect(next.features).toEqual(spec.features);
    expect(next.notes.length).toBeGreaterThan(spec.notes.length);
  });

  it('모델 응답이 없으면 null로 안전하게 되돌린다', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')));
    const plan = await planMeeting('테스트 주제', analyzeTopic('테스트 주제'), spec, DEFAULT_TEAM, {
      provider: 'openai',
      key: 'sk-test',
      model: '',
    });
    expect(plan).toBeNull();
  });

  it('모델 JSON을 검증해 대사와 설계만 받아들인다', async () => {
    const body = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              lines: [
                { actor: 'cota', stage: 'meet', text: '회의를 시작합니다. 실제로 만듭니다.' },
                { actor: '없는직원', stage: 'meet', text: '직원 id가 틀리면 첫 직원으로 보정합니다.' },
                { actor: 'momo', stage: 'meet', text: '화면은 세 덩어리로 갑니다.' },
                { actor: 'jun', stage: 'work', text: '코드를 작성합니다.' },
                { actor: 'ria', stage: 'work', text: '문구를 정리합니다.' },
                { actor: 'theo', stage: 'work', text: '지표를 확인합니다.' },
              ],
              spec: { title: '검증된 제목', palette: '무지개', items: ['하나', '둘', '셋'] },
            }),
          },
        },
      ],
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => body } as Response));
    const plan = await planMeeting('테스트 주제', analyzeTopic('테스트 주제'), spec, DEFAULT_TEAM, {
      provider: 'openai',
      key: 'sk-test',
      model: '',
    });
    expect(plan).not.toBeNull();
    expect(plan?.lines.length).toBe(6);
    expect(plan?.lines[1].actor).toBe('cota');
    expect(plan?.spec.title).toBe('검증된 제목');
    expect(plan?.spec.palette).toBeUndefined();
  });
});

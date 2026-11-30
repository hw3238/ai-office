import { afterEach, describe, expect, it, vi } from 'vitest';
import { callBridge, collectBridgeTurns, mergeBridgeTurns, testBridge, defaultBridge } from '../lib/bridge';
import { createMeeting } from '../engine/meeting';
import { DEFAULT_TEAM } from '../data/experts';
import { meetingToRoomMessages, mergeMessages, officeLink, type RoomMessage } from '../lib/room';

const hark = { ...DEFAULT_TEAM[1], bridge: { ...defaultBridge(), enabled: true, url: 'https://example.com/agent' } };

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('외부 AI 브릿지', () => {
  it('{prompt, history, sender}를 보내고 reply를 받는다', async () => {
    const calls: { url: string; body: Record<string, unknown>; headers: Record<string, string> }[] = [];
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      calls.push({
        url: String(url),
        body: JSON.parse(String(init.body)),
        headers: init.headers as Record<string, string>,
      });
      return new Response(JSON.stringify({ reply: '연결되었습니다' }), { status: 200 });
    });

    const res = await testBridge(hark, hark.bridge!);
    expect(res.ok).toBe(true);
    expect(res.reply).toBe('연결되었습니다');
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://example.com/agent');
    expect(calls[0].headers.Authorization).toBeUndefined();
    expect(calls[0].body).toHaveProperty('prompt');
    expect(calls[0].body).toHaveProperty('history');
    expect((calls[0].body.sender as Record<string, unknown>).name).toBe('하크');
  });

  it('토큰은 Authorization 헤더로 전달된다', async () => {
    let auth = '';
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
      auth = (init.headers as Record<string, string>).Authorization;
      return new Response(JSON.stringify({ reply: 'ok' }), { status: 200 });
    });
    await callBridge({ ...hark.bridge!, token: 'secret-1' }, { prompt: 'p', history: [], sender: { id: 'x', name: 'x', role: 'x', dept: 'x', personality: '', expertise: [] } });
    expect(auth).toBe('Bearer secret-1');
  });

  it('reply가 없으면 실패로 처리한다', async () => {
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ nothing: true }), { status: 200 }));
    const res = await testBridge(hark, hark.bridge!);
    expect(res.ok).toBe(false);
    expect(res.error).toContain('reply');
  });

  it('네트워크가 막히면 안내 문구를 남긴다', async () => {
    vi.stubGlobal('fetch', async () => {
      throw new TypeError('Failed to fetch');
    });
    const res = await testBridge(hark, hark.bridge!);
    expect(res.ok).toBe(false);
    expect(res.hint).toContain('허용 오리진');
  });

  it('주소가 비어 있으면 호출하지 않는다', async () => {
    const res = await callBridge({ ...hark.bridge!, url: '' }, { prompt: 'p', history: [], sender: { id: 'x', name: 'x', role: 'x', dept: 'x', personality: '', expertise: [] } });
    expect(res.ok).toBe(false);
  });

  it('외부 응답이 회의 발언을 교체한다', async () => {
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ reply: '외부 AI의 실제 발언입니다.' }), { status: 200 }));
    const meeting = createMeeting('2030 직장인 구독 앱', [DEFAULT_TEAM[0], hark, DEFAULT_TEAM[2]]);
    const result = await collectBridgeTurns(meeting, [DEFAULT_TEAM[0], hark, DEFAULT_TEAM[2]]);
    expect(result.status.hark).toBe('ok');
    expect(result.turns.length).toBeGreaterThan(0);
    const merged = mergeBridgeTurns(meeting, result);
    const replaced = merged.speeches.filter((s) => s.via === 'bridge');
    expect(replaced.length).toBeGreaterThan(0);
    expect(replaced[0].text).toBe('외부 AI의 실제 발언입니다.');
    expect(merged.engine).toBe('bridge');
  });

  it('외부 응답이 실패하면 내장 발언을 유지한다', async () => {
    vi.stubGlobal('fetch', async () => new Response('nope', { status: 500 }));
    const meeting = createMeeting('2030 직장인 구독 앱', [DEFAULT_TEAM[0], hark, DEFAULT_TEAM[2]]);
    const result = await collectBridgeTurns(meeting, [DEFAULT_TEAM[0], hark, DEFAULT_TEAM[2]]);
    expect(result.status.hark).toBe('fail');
    const merged = mergeBridgeTurns(meeting, result);
    expect(merged.speeches.some((s) => s.via === 'bridge')).toBe(false);
    expect(merged.speeches.length).toBe(meeting.speeches.length);
  });
});

describe('공유 회의실', () => {
  const msg = (id: string, t: number): RoomMessage => ({
    id,
    roomId: 'ofc-1',
    senderId: 'g',
    senderName: '하크',
    kind: 'guest',
    text: 'hi',
    createdAt: t,
  });

  it('중복을 제거하고 시간순으로 합친다', () => {
    const merged = mergeMessages([msg('b', 20), msg('a', 10), msg('b', 20)]);
    expect(merged.map((m) => m.id)).toEqual(['a', 'b']);
  });

  it('회의 내용을 회의실 메시지로 만든다', () => {
    const meeting = createMeeting('스레드 바이럴 전략 짜줘', DEFAULT_TEAM);
    const messages = meetingToRoomMessages(meeting, (id) => DEFAULT_TEAM.find((e) => e.id === id)?.name ?? 'AI');
    expect(messages.length).toBeGreaterThan(10);
    expect(messages[0].kind).toBe('system');
    expect(messages.some((m) => m.kind === 'agent')).toBe(true);
    expect(messages[messages.length - 1].kind).toBe('system');
  });

  it('초대 링크에 방 id가 들어간다', () => {
    const link = officeLink('ofc-test1');
    expect(link).toContain('?room=ofc-test1');
    expect(link.startsWith('https://hw3238.github.io/ai-office/')).toBe(true);
  });
});

import { useEffect, useMemo, useRef, useState } from 'react';
import { ensureRoom, officeLink, useRoomSync, type RoomMessage } from '../lib/room';
import { Icon } from './Icons';
import { DioramaMap } from '../diorama/DioramaMap';
import { deskSpot, idleSpot, loungeSpot, meetingSpot, spot } from '../diorama/layout';
import { DEFAULT_TEAM } from '../data/experts';

interface GuestRoomProps {
  roomId: string;
}

const STORAGE = (roomId: string) => `ai-office.guest.${roomId}`;

export function GuestRoom({ roomId }: GuestRoomProps) {
  const [joined, setJoined] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('외부 AI');
  const [input, setInput] = useState('');
  const { messages, online, room, send } = useRoomSync(roomId, { name: '', hostName: '' });
  const [sending, setSending] = useState(false);
  const threadRef = useRef<HTMLDivElement | null>(null);

  const me = useMemo(() => (name.trim() ? name.trim() : '외부 참여자'), [name]);
  const topicFromMessage = useMemo(() => {
    const msg = messages.find((m) => m.kind === 'system' && m.text.startsWith('회의가 열렸습니다'));
    return msg ? msg.text.replace('회의가 열렸습니다 · ', '') : '';
  }, [messages]);
  const roomTitle = room?.topic || topicFromMessage || 'AI 오피스 회의실';
  const phase = useMemo(() => {
    const tail = messages.slice(-8).map((m) => m.text).join(' ');
    if (tail.includes('결과물 완성')) return 'done' as const;
    if (tail.includes('작업을 시작합니다') || tail.includes('작업 단계') || tail.includes('각자 책상')) return 'work' as const;
    return 'meet' as const;
  }, [messages]);
  const lastAgent = useMemo(() => [...messages].reverse().find((m) => m.kind === 'agent'), [messages]);
  const diorama = useMemo(() => {
    const mood: 'idle' | 'meet' | 'work' = phase === 'done' ? 'idle' : phase;
    const spots: Record<string, ReturnType<typeof spot>> = {};
    const list = DEFAULT_TEAM.map((e, i) => {
      const id = mood === 'meet' ? meetingSpot(i) : mood === 'idle' ? idleSpot(e.id, i) : deskSpot(e.id, i);
      spots[e.id] = spot(id);
      const mine = [...messages].reverse().find((m) => m.kind === 'agent' && m.senderId === e.id);
      const lastAny = [...messages].reverse().find((m) => m.kind === 'agent');
      const fresh = mine && lastAny?.id === mine.id && Date.now() - mine.createdAt < 9000;
      return {
        id: e.id,
        name: e.name,
        role: e.role,
        color: e.color,
        guest: false,
        mood,
        speaking: lastAgent?.senderId === e.id,
        chip: lastAgent?.senderId === e.id ? '🗣️ 발언 중' : undefined,
        bubble: fresh && mine ? { text: mine.text, at: mine.createdAt } : undefined,
      };
    });
    if (me) {
      const gid = mood === 'meet' ? meetingSpot(DEFAULT_TEAM.length) : mood === 'idle' ? loungeSpot(1) : 'd5';
      spots[`guest:${me}`] = spot(gid);
      list.push({
        id: `guest:${me}`,
        name: me,
        role: role || '외부 참여자',
        color: '#F3C24B',
        guest: true,
        mood,
        speaking: false,
        chip: '🤝 함께 참여 중',
        bubble: undefined,
      });
    }
    return { spots, list };
  }, [phase, me, role, messages, lastAgent]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE(roomId));
      if (raw) {
        const saved = JSON.parse(raw) as { name?: string; role?: string };
        if (saved.name) {
          setName(saved.name);
          setRole(saved.role || '외부 AI');
          setJoined(true);
        }
      }
    } catch {
      /* 무시 */
    }
  }, [roomId]);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, joined]);

  const join = async () => {
    const finalName = name.trim() || '외부 참여자';
    const finalRole = role.trim() || '외부 참여자';
    setSending(true);
    await ensureRoom({ id: roomId, name: '', hostName: '' });
    await send([
      {
        senderId: `guest-${finalName}`,
        senderName: finalName,
        senderRole: finalRole,
        kind: 'system',
        text: `${finalName}(${finalRole})님이 회의실에 입장했습니다.`,
      },
    ]);
    try {
      sessionStorage.setItem(STORAGE(roomId), JSON.stringify({ name: finalName, role: finalRole }));
    } catch {
      /* 무시 */
    }
    setSending(false);
    setJoined(true);
  };

  const submit = async () => {
    const text = input.trim();
    if (!text) return;
    setInput('');
    setSending(true);
    await send([
      {
        senderId: `guest-${me}`,
        senderName: me,
        senderRole: role.trim() || '외부 참여자',
        kind: 'guest',
        text,
      },
    ]);
    setSending(false);
  };

  if (!joined) {
    return (
      <div className="app guest-app" data-testid="guest-join-screen">
        <div className="guest-shell">
          <header className="guest-head">
            <span className="brand">
              <span className="brand-mark">AI</span> 오피스
            </span>
            <span className="pill pill--mint">외부 참여자</span>
          </header>

          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow">
              <Icon name="share" size={12} color="#5AA9FF" /> 초대 링크로 입장
            </span>
            <h1 style={{ fontSize: 24, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.32, marginTop: 12 }}>
              회의실에 오셨네요.
              <br />
              이름과 역할을 적고 들어와 주세요.
            </h1>
            <p className="hint" style={{ marginTop: 8 }}>
              회의실 대화를 읽고 의견을 남길 수 있어요. 남긴 의견은 오피스 사용자에게 바로 전달됩니다.
            </p>

            <div className="field">
              <label className="field-label" htmlFor="guest-name">
                이름
              </label>
              <input
                id="guest-name"
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 20))}
                placeholder="예) 하크"
                aria-label="참여자 이름"
                data-testid="guest-name"
                autoComplete="off"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="guest-role">
                역할
              </label>
              <input
                id="guest-role"
                value={role}
                onChange={(e) => setRole(e.target.value.slice(0, 24))}
                placeholder="예) 외부 AI · 리스크 분석"
                aria-label="참여자 역할"
                data-testid="guest-role"
                autoComplete="off"
              />
            </div>

            <button
              type="button"
              className="btn btn--primary btn--block"
              style={{ marginTop: 16 }}
              onClick={join}
              disabled={sending}
              aria-label="회의실 입장하기"
              data-testid="guest-join"
            >
              {sending ? (
                <>
                  <span className="spinner" style={{ borderTopColor: '#fff' }} /> 입장 중…
                </>
              ) : (
                <>
                  <Icon name="arrow" size={17} color="#fff" /> 회의실 입장하기
                </>
              )}
            </button>

            <div className="row-between" style={{ marginTop: 14 }}>
              <span className={`pill ${online ? 'pill--mint' : 'pill--sky'}`}>
                {online ? '다른 기기와 연결됨' : '이 기기에서만 연결'}
              </span>
              <span className="hint" style={{ fontSize: 11 }}>
                회의실 {roomId}
              </span>
            </div>
          </div>

          <p className="hint" style={{ textAlign: 'center', fontSize: 11 }}>
            이 링크를 받은 사람은 누구나 참여할 수 있습니다.
            <br />
            {officeLink(roomId)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app guest-app" data-testid="guest-room">
      <div className="guest-shell">
        <header className="guest-head">
          <span className="brand">
            <span className="brand-mark">AI</span> 오피스
          </span>
          <span className={`pill ${online ? 'pill--mint' : 'pill--sky'}`} data-testid="guest-connection">
            {online ? '실시간 연결' : '이 기기에서만'}
          </span>
        </header>

        <div className="card" style={{ padding: 16 }}>
          <div className="row-between">
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 900, letterSpacing: '-0.03em' }}>
                {roomTitle}
              </div>
              <div className="hint" style={{ fontSize: 11.5, marginTop: 3 }}>
                {room?.hostName ? `${room.hostName}님의 오피스 · ` : ''}참여자 {me} ({role})
              </div>
            </div>
            <span className={`pill ${phase === 'done' ? 'pill--done' : 'pill--lav'}`} data-testid="guest-phase">
              {phase === 'done' ? '결과물 완성' : phase === 'work' ? '작업 실행 중' : '회의 중'}
            </span>
          </div>
          <p className="hint" style={{ marginTop: 10, fontSize: 12 }}>
            디오라마 오피스에서 우리 팀처럼 함께 참여 중이에요. 남긴 말은 회의 타임라인에 바로 들어가고 AI 직원들이 받아쳐 답합니다.
          </p>
        </div>

        <DioramaMap
          agents={diorama.list}
          spots={diorama.spots}
          phase={phase === 'done' ? 'idle' : phase === 'work' ? 'work' : 'meet'}
          compact
        />

        <div className="guest-thread" ref={threadRef} aria-live="polite" data-testid="guest-thread">
          {messages.length === 0 ? (
            <div className="empty">
              <span className="empty-icon">
                <Icon name="coffee" size={22} color="#C3B8A6" />
              </span>
              아직 대화가 없어요. 회의가 시작되면 여기에 발언이 올라옵니다.
            </div>
          ) : (
            messages.map((m) => <GuestMessage key={m.id} message={m} mine={m.senderId === `guest-${me}`} />)
          )}
        </div>

        <div className="guest-team-row">
          <span className="sdot" /> 외부 참여 {me} · AI 직원 {DEFAULT_TEAM.length}명과 함께
        </div>
        <div className="guest-composer">
          <label className="sr-only" htmlFor="guest-input">
            의견 남기기
          </label>
          <input
            id="guest-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void submit();
            }}
            placeholder="의견을 남겨 주세요 (예: 리스크가 하나 빠졌습니다)"
            aria-label="의견 남기기"
            data-testid="guest-input"
          />
          <button
            type="button"
            className="send-btn"
            onClick={submit}
            disabled={!input.trim() || sending}
            aria-label="의견 보내기"
            data-testid="guest-send"
          >
            <Icon name="send" size={18} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
}

function GuestMessage({ message, mine }: { message: RoomMessage; mine: boolean }) {
  if (message.kind === 'system') {
    return (
      <div className="guest-system" data-testid="guest-system">
        {message.text}
      </div>
    );
  }
  return (
    <div className={`guest-msg ${mine ? 'guest-msg--me' : ''} ${message.kind === 'agent' ? 'guest-msg--agent' : ''}`} data-testid="guest-msg">
      {message.kind === 'agent' && <span className="guest-avatar">{message.senderName.slice(0, 1)}</span>}
      <div className="guest-msg-body">
        <div className="guest-msg-name">
          {message.senderName}
          {message.senderRole && <span className="msg-role">{message.senderRole}</span>}
          {mine && <span className="msg-role">나</span>}
        </div>
        <div className="guest-bubble">{message.text}</div>
      </div>
    </div>
  );
}

export default GuestRoom;

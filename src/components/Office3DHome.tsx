import { useEffect, useMemo, useState } from 'react';
import type { Expert } from '../types';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { OfficeWorld } from '../office3d/OfficeWorld';
import { DEPTS, DEPT_BY_KEY, teamOf } from '../data/experts';
import { KIND_LABEL } from '../live/classify';
import { PALETTES, type LiveSession } from '../live/types';
import { formatTime } from '../lib/export';
import type { RoomMessage } from '../lib/room';

interface Props {
  userName: string;
  team: Expert[];
  sessions: LiveSession[];
  guests: RoomMessage[];
  online: boolean;
  onStart: (topic: string) => void;
  onOpenSession: (id: string) => void;
  onInvite: () => void;
  onCopyLink: () => void;
  onOpenProfile: () => void;
}

const TOPICS = [
  '2030 직장인 구독 앱 랜딩페이지 만들어줘',
  '이번 달 가계부 앱 만들어줘',
  '3분 안에 끝나는 기억력 미니게임 만들어줘',
  '코인 시세 대시보드 만들어줘',
  '동네 카페 예약 신청 폼 만들어줘',
];

const AMBIENT = [
  '오늘은 뭐 만들까요? 회의만 하고 끝내지 말고, 실제로 돌아가는 걸 만들어 봐요.',
  '새 주제를 던져주시면 회의부터 실행까지 알아서 갑니다.',
  '책상에 앉아서 기다리는 중이에요. 일감 주세요!',
  '첫 화면이 제일 중요해요. 거기서 결과가 보여야 해요.',
];

const AMBIENT_BY = ['cota', 'jun', 'momo', 'ria'];

function greetingWord(h: number): string {
  if (h < 6) return '늦은 밤이에요';
  if (h < 12) return '좋은 아침이에요';
  if (h < 18) return '좋은 오후예요';
  return '편안한 저녁이에요';
}

function guestColor(name: string): string {
  const palette = ['#F5A97F', '#7BC5AE', '#8FA8F0', '#C79BE8', '#E8A0B8', '#E4C06A'];
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}

export function Office3DHome({
  userName,
  team,
  sessions,
  guests,
  online,
  onStart,
  onOpenSession,
  onInvite,
  onCopyLink,
  onOpenProfile,
}: Props) {
  const [topic, setTopic] = useState('');
  const [ambient, setAmbient] = useState(0);
  const hour = new Date().getHours();

  useEffect(() => {
    const t = window.setInterval(() => setAmbient((v) => v + 1), 7000);
    return () => window.clearInterval(t);
  }, []);

  const guestNames = useMemo(() => {
    const names: { name: string; role: string }[] = [];
    for (const g of guests) {
      if (g.kind === 'system') continue;
      if (!names.some((n) => n.name === g.senderName)) names.push({ name: g.senderName, role: g.senderRole || '외부 참여자' });
    }
    return names;
  }, [guests]);

  const agents = useMemo(
    () => [
      ...team.map((e) => ({ id: e.id, name: e.name, color: e.color })),
      ...guestNames.map((g) => ({ id: `guest:${g.name}`, name: g.name, color: guestColor(g.name), guest: true })),
    ],
    [team.map((e) => e.id).join(','), guestNames.map((g) => g.name).join(',')],
  );

  const activity = useMemo(() => {
    const out: Record<string, { mode: 'idle' | 'meet' | 'work' }> = {};
    for (const a of agents) out[a.id] = { mode: 'idle' };
    return out;
  }, [agents.map((a) => a.id).join(',')]);

  const bubbles = useMemo(() => {
    const who = agents[ambient % Math.max(1, agents.length)];
    if (!who) return [];
    const presetName = AMBIENT_BY.find((id) => agents.some((a) => a.id === id));
    const actor = ambient % 3 === 0 && presetName ? presetName : who.id;
    return [
      {
        actor,
        name: agents.find((a) => a.id === actor)?.name ?? who.name,
        text: AMBIENT[ambient % AMBIENT.length],
        at: Date.now(),
        kind: 'talk',
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ambient, agents.length]);
  const speaker = bubbles[0]?.actor ?? null;

  const recent = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 4);

  const submit = () => {
    const t = topic.trim();
    if (!t) return;
    setTopic('');
    onStart(t);
  };

  return (
    <div className="main office-home" data-testid="office-screen">
      <header className="greeting">
        <h1>
          {userName}님, {greetingWord(hour)}.
          <br />
          오늘은 무엇을 <span>만들까요?</span>
        </h1>
        <p>AI 직원들이 3D 오피스에서 회의하고, 실제로 동작하는 결과물까지 만들어 실행합니다.</p>
      </header>

      <OfficeWorld
        agents={agents}
        activity={activity}
        speakerId={speaker}
        messages={bubbles}
        preset="overview"
        onPick={(id) => {
          const e = team.find((x) => x.id === id);
          if (e) onOpenProfile();
        }}
        height={330}
      />

      <div className="row-between" style={{ padding: '0 4px' }}>
        <span className="hint">
          우리 팀 <b style={{ color: 'var(--ink)' }}>{team.length}명</b> · 오피스에서 대기 중
          {guestNames.length > 0 && <> · 외부 참여 {guestNames.length}명</>}
        </span>
        <button type="button" className="team-toggle" onClick={onInvite} data-testid="invite-open">
          <Icon name="plus" size={13} color="#3C86D6" strokeWidth={2.6} /> AI 직원 초대
        </button>
      </div>

      <div className="card card--tint start-card-home">
        <div className="sec">
          <div className="sec-title">
            <Icon name="sparkle" size={17} color="#8B7CFF" /> 무엇을 만들까요?
          </div>
          <span className="pill pill--lav">회의 → 작업 → 실행 자동</span>
        </div>
        <div className="composer">
          <div className="composer-box">
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submit();
              }}
              placeholder="예) 2030 직장인 구독 앱 랜딩페이지 만들어줘"
              aria-label="만들 것"
              data-testid="topic-input"
            />
            <button type="button" className="send-btn" onClick={submit} disabled={!topic.trim()} aria-label="작업 시작" data-testid="topic-send">
              <Icon name="arrow" size={20} color="#fff" strokeWidth={2.2} />
            </button>
          </div>
          <div className="chips">
            {TOPICS.map((t) => (
              <button key={t} type="button" className="chip" onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="start-flow">
          <span><b>1</b> 직원들이 회의실에 모여요</span>
          <span><b>2</b> 합의되면 각자 책상으로</span>
          <span><b>3</b> 실제 코드로 결과물 완성</span>
        </div>
      </div>

      <button type="button" className="invite-link" onClick={onCopyLink} data-testid="copy-room-link">
        <span className="invite-link-ic">
          <Icon name="share" size={17} color="#3C86D6" />
        </span>
        <span style={{ flex: 1, textAlign: 'left' }}>
          <span className="invite-link-title">오피스 초대 링크 복사</span>
          <span className="invite-link-sub">외부 AI·동료가 이 링크로 들어와 3D 회의에 함께 참여해요</span>
        </span>
        <span className={`pill ${online ? 'pill--mint' : 'pill--sky'}`}>{online ? '다른 기기 연결' : '연결 준비 중'}</span>
      </button>

      {guestNames.length > 0 && (
        <div className="card card--tint" data-testid="guest-list">
          <div className="sec">
            <div className="sec-title">
              <Icon name="users" size={16} color="#8B7CFF" /> 외부 참여자 · 함께 회의 중
            </div>
            <span className="pill pill--mint">팀처럼 참여</span>
          </div>
          <div className="guest-joined">
            {guestNames.map((g) => (
              <span key={g.name} className="guest-joined-item">
                <i style={{ background: guestColor(g.name) }}>{g.name.slice(0, 1)}</i>
                <span>
                  <b>{g.name}</b>
                  <em>{g.role}</em>
                </span>
              </span>
            ))}
          </div>
          <p className="hint" style={{ fontSize: 11, marginTop: 8 }}>
            보낸 말은 바로 회의 타임라인에 들어가고, AI 직원들이 받아쳐 답합니다. 3D 오피스에도 함께 서 있어요.
          </p>
        </div>
      )}

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="code" size={17} color="#5AA9FF" /> 최근 작업
          </div>
          <span className="pill">{sessions.length}개</span>
        </div>
        {recent.length === 0 ? (
          <div className="empty">
            <span className="empty-icon">
              <Icon name="sparkle" size={22} color="#C3B8A6" />
            </span>
            아직 만든 결과물이 없어요.
            <br />
            주제를 적으면 회의부터 실행까지 자동으로 완성합니다.
          </div>
        ) : (
          <div className="session-list">
            {recent.map((s) => {
              const p = PALETTES[s.spec.palette];
              return (
                <button key={s.id} type="button" className="session-card" onClick={() => onOpenSession(s.id)} data-testid="session-card">
                  <span className="session-thumb" style={{ background: `linear-gradient(135deg, ${p.soft}, ${p.primary}33)` }}>
                    <b>{s.spec.brand.slice(0, 2)}</b>
                  </span>
                  <span className="session-meta">
                    <span className="session-title">{s.spec.title}</span>
                    <span className="session-sub">
                      {KIND_LABEL[s.spec.kind]} · v{s.versions.length} · {formatTime(s.updatedAt)}
                    </span>
                  </span>
                  <span className={`pill ${s.status === 'done' ? 'pill--done' : 'pill--sky'}`} style={{ fontSize: 10 }}>
                    {s.status === 'done' ? '완료' : s.status === 'paused' ? '멈춤' : '진행 중'}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="users" size={17} color="#8B7CFF" /> 우리 팀
          </div>
          <button type="button" className="sec-more" onClick={onOpenProfile}>
            팀 관리 <Icon name="chevron" size={14} color="#8E8A99" />
          </button>
        </div>
        <div className="dept-group">
          {DEPTS.map((d) => {
            const members = teamOf(team, d.key);
            if (!members.length) return null;
            return (
              <div key={d.key} style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                <div className="dept-head">
                  <span className="dept-dot" style={{ background: d.color }} />
                  {d.name}
                  <span className="dept-motto">{d.motto}</span>
                </div>
                {members.map((e) => (
                  <button key={e.id} type="button" className="member-row" onClick={onOpenProfile}>
                    <Avatar expert={e} size={38} />
                    <span className="member-meta">
                      <span className="member-name">
                        {e.name}
                        {e.custom && <span className="mini-tag">새 직원</span>}
                      </span>
                      <span className="member-role">{e.role}</span>
                    </span>
                    <span className="mini-tag">{DEPT_BY_KEY[e.dept].short}</span>
                  </button>
                ))}
              </div>
            );
          })}
          {guestNames.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 4 }}>
              <div className="dept-head">
                <span className="dept-dot" style={{ background: '#FFC978' }} />
                외부 참여 · 팀으로 합류
                <span className="dept-motto">링크로 들어와 회의에 함께</span>
              </div>
              {guestNames.map((g) => (
                <div key={g.name} className="member-row" style={{ cursor: 'default' }} data-testid="guest-member">
                  <span className="guest-mini" style={{ background: guestColor(g.name), width: 38, height: 38, fontSize: 15 }}>
                    {g.name.slice(0, 1)}
                  </span>
                  <span className="member-meta">
                    <span className="member-name">{g.name}</span>
                    <span className="member-role">{g.role}</span>
                  </span>
                  <span className="mini-tag">외부</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Office3DHome;

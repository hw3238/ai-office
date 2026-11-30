import { useState } from 'react';
import type { Expert, Meeting } from '../types';
import { DEPTS, DEPT_BY_KEY, teamOf } from '../data/experts';
import { RoomView } from './RoomView';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { SUGGESTED_TOPICS } from '../engine/meeting';
import { formatDate } from '../lib/export';
import type { RoomMessage } from '../lib/room';

interface OfficeScreenProps {
  userName: string;
  team: Expert[];
  meetings: Meeting[];
  onStart: (topic: string) => void;
  onOpenMeeting: (id: string, tab?: 'team' | 'joint' | 'report') => void;
  onInvite: () => void;
  onOpenProfile: () => void;
  onCopyLink: () => void;
  guestCount: number;
  online: boolean;
  guests: RoomMessage[];
}

function greetingWord(h: number): string {
  if (h < 6) return '늦은 밤이에요';
  if (h < 12) return '좋은 아침이에요';
  if (h < 18) return '좋은 오후예요';
  return '편안한 저녁이에요';
}

export function OfficeScreen({
  userName,
  team,
  meetings,
  onStart,
  onOpenMeeting,
  onInvite,
  onOpenProfile,
  onCopyLink,
  guestCount,
  online,
  guests,
}: OfficeScreenProps) {
  const [topic, setTopic] = useState('');
  const hour = new Date().getHours();
  const running = meetings.find((m) => m.status !== 'done');
  const done = meetings.filter((m) => m.status === 'done').slice(0, 3);

  const submit = () => {
    const t = topic.trim();
    if (!t) return;
    setTopic('');
    onStart(t);
  };

  return (
    <div className="main" data-testid="office-screen">
      <header className="greeting">
        <h1>
          {userName}님, {greetingWord(hour)}.
          <br />
          오늘은 어떤 아이디어를 <span>회의</span>에 올릴까요?
        </h1>
        <p>AI 직원 6명이 팀 회의를 열고, 실행 가능한 전략으로 정리해드려요.</p>
      </header>

      <RoomView team={team} goals={['아이디어 구체화', '핵심 전략 정리', '첫 실행 정하기']} />

      <div className="row-between" style={{ padding: '0 4px' }}>
        <span className="hint">
          우리 팀 <b style={{ color: 'var(--ink)' }}>{team.length}명</b> · 회의실 대기 중
          {guestCount > 0 && <> · 외부 참여 {guestCount}명</>}
        </span>
        <button type="button" className="team-toggle" onClick={onInvite} data-testid="invite-open">
          <Icon name="plus" size={13} color="#3C86D6" strokeWidth={2.6} /> AI 직원 초대
        </button>
      </div>

      <button type="button" className="invite-link" onClick={onCopyLink} data-testid="copy-room-link">
        <span className="invite-link-ic">
          <Icon name="share" size={17} color="#3C86D6" />
        </span>
        <span style={{ flex: 1, textAlign: 'left' }}>
          <span className="invite-link-title">오피스 초대 링크 복사</span>
          <span className="invite-link-sub">
            외부 AI가 이 링크로 회의실에 입장해 발언할 수 있어요
          </span>
        </span>
        <span className={`pill ${online ? 'pill--mint' : 'pill--sky'}`}>{online ? '다른 기기 연결' : '연결 준비 중'}</span>
      </button>

      {guests.length > 0 && (
        <div className="card card--tint" data-testid="guest-preview">
          <div className="sec">
            <div className="sec-title">
              <Icon name="users" size={16} color="#8B7CFF" /> 외부 참여자 의견
            </div>
            <span className="pill pill--lav">{guests.length}개</span>
          </div>
          {guests.slice(-2).map((g) => (
            <div key={g.id} className="guest-item">
              <span className="guest-avatar" style={{ width: 26, height: 26, fontSize: 11 }}>
                {g.senderName.slice(0, 1)}
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="guest-item-name">
                  {g.senderName}
                  {g.senderRole && <span className="msg-role">{g.senderRole}</span>}
                </div>
                <div className="guest-item-text">{g.text}</div>
              </div>
            </div>
          ))}
          <p className="hint" style={{ fontSize: 11, marginTop: 8 }}>
            회의를 열면 이 의견을 회의에 반영할 수 있어요.
          </p>
        </div>
      )}

      <div className="card card--tint">
        <div className="sec">
          <div className="sec-title">
            <Icon name="sparkle" size={17} color="#8B7CFF" /> 새 회의 열기
          </div>
        </div>
        <div className="composer">
          <div className="composer-box">
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submit();
              }}
              placeholder="예) 2030 직장인 타깃 구독형 앱 기획해줘"
              aria-label="회의 주제"
              data-testid="topic-input"
            />
            <button type="button" className="send-btn" onClick={submit} disabled={!topic.trim()} aria-label="회의 시작" data-testid="topic-send">
              <Icon name="arrow" size={20} color="#fff" strokeWidth={2.2} />
            </button>
          </div>
          <div className="chips">
            {SUGGESTED_TOPICS.map((t) => (
              <button key={t} type="button" className="chip" onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {running && (
        <div className="card">
          <div className="sec">
            <div className="sec-title">
              <Icon name="clock" size={17} color="#5AA9FF" /> 진행 중인 회의
            </div>
            <span className="pill pill--sky">{running.status === 'ready' ? '시작 전' : '회의 중'}</span>
          </div>
          <button type="button" className="meeting-card" onClick={() => onOpenMeeting(running.id, 'joint')} style={{ boxShadow: 'none', border: 0, padding: 0 }}>
            <div className="meeting-card-top">
              <div>
                <div className="meeting-topic">{running.topic}</div>
                <div className="meeting-sub" style={{ marginTop: 4 }}>
                  {running.participants.length}명 참여 · {running.analysis.domainLabel} · {formatDate(running.createdAt)}
                </div>
              </div>
              <Icon name="chevron" size={18} color="#BCB3A4" />
            </div>
          </button>
        </div>
      )}

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="chart" size={17} color="#FF9B85" /> 최근 보고서
          </div>
          <span className="sec-more">전체 보기</span>
        </div>
        {done.length === 0 ? (
          <div className="empty">
            <span className="empty-icon">
              <Icon name="edit" size={22} color="#C3B8A6" />
            </span>
            아직 보고서가 없어요.
            <br />
            첫 회의를 열면 요약·전략·체크리스트가 정리됩니다.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {done.map((m) => (
              <button key={m.id} type="button" className="meeting-card" onClick={() => onOpenMeeting(m.id, 'report')}>
                <div className="meeting-card-top">
                  <div>
                    <div className="meeting-topic">{m.report.title}</div>
                    <div className="meeting-sub" style={{ marginTop: 5 }}>
                      <Icon name="calendar" size={12} color="#BCB3A4" /> {formatDate(m.createdAt)}
                      <span className="pill pill--done" style={{ padding: '2px 7px' }}>
                        완료
                      </span>
                    </div>
                  </div>
                  <div className="ava-stack">
                    {m.participants.slice(0, 3).map((id) => {
                      const e = team.find((x) => x.id === id);
                      return e ? <Avatar key={id} expert={e} size={24} /> : null;
                    })}
                  </div>
                </div>
              </button>
            ))}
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
        </div>
      </div>
    </div>
  );
}

export default OfficeScreen;

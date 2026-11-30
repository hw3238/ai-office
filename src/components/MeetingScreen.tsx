import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dept, Expert, Meeting, Speech } from '../types';
import { DEPTS, DEPT_BY_KEY } from '../data/experts';
import { Avatar, PRESENCE_LABEL, type Presence } from './Avatar';
import { Icon } from './Icons';
import { ReportView } from './ReportView';
import type { RoomMessage } from '../lib/room';

interface MeetingScreenProps {
  meeting: Meeting;
  team: Expert[];
  initialTab?: 'team' | 'joint' | 'report';
  onBack: () => void;
  onUpdate: (m: Meeting) => void;
  onRevise: (text: string) => void;
  onToggleCheck: (id: string) => void;
  onToast: (msg: string) => void;
  guests?: RoomMessage[];
  onApplyGuest?: (text: string) => void;
  onCopyLink?: () => void;
  online?: boolean;
}

const QUICK_ASKS = ['예산 0원으로 줄여줘', '타깃을 10대로 바꿔줘', '더 구체적으로 알려줘'];

export function MeetingScreen({
  meeting,
  team,
  initialTab,
  onBack,
  onUpdate,
  onRevise,
  onToggleCheck,
  onToast,
  guests = [],
  onApplyGuest,
  onCopyLink,
}: MeetingScreenProps) {
  const speeches = meeting.speeches;
  const total = speeches.length;
  const [visible, setVisible] = useState(() => (meeting.status === 'done' ? total : 0));
  const [tab, setTab] = useState<'team' | 'joint' | 'report'>(() => (meeting.status === 'done' ? 'report' : initialTab ?? 'team'));
  const [openDepts, setOpenDepts] = useState<Dept[]>(() => DEPTS.map((d) => d.key));
  const [ask, setAsk] = useState('');
  const meetingRef = useRef(meeting);
  meetingRef.current = meeting;

  const finished = visible >= total && total > 0;

  useEffect(() => {
    if (finished) return;
    if (visible >= total) return;
    const t = window.setTimeout(() => setVisible((v) => Math.min(total, v + 1)), 380);
    return () => window.clearTimeout(t);
  }, [visible, total, finished]);

  useEffect(() => {
    if (finished && meeting.status !== 'done') {
      onUpdate({ ...meetingRef.current, status: 'done', stage: 3 });
    }
  }, [finished, meeting.status, onUpdate]);

  useEffect(() => {
    if (meeting.revision > 0) {
      setTab('joint');
    }
  }, [meeting.revision]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [meeting.id]);

  useEffect(() => {
    if (tab === 'report') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  const expertOf = (id: string) => team.find((e) => e.id === id);
  const current = speeches[Math.min(visible, total - 1)];
  const nextSpeaker = speeches[visible];
  const speaker = current ? expertOf(current.expertId) : undefined;

  const presence: Record<string, Presence> = {};
  team
    .filter((e) => meeting.participants.includes(e.id))
    .forEach((e) => {
      presence[e.id] = finished ? 'done' : nextSpeaker?.expertId === e.id ? 'write' : e.id === current?.expertId ? 'talk' : 'think';
    });

  const teamSpeeches = useMemo(() => speeches.filter((s) => s.stage === 'team'), [speeches]);
  const jointSpeeches = useMemo(() => speeches.filter((s) => s.stage === 'joint'), [speeches]);

  const goTab = (next: 'team' | 'joint' | 'report') => {
    if (next !== 'team' && visible < teamSpeeches.length) {
      setVisible(teamSpeeches.length);
    }
    setTab(next);
  };

  const sendAsk = () => {
    const text = ask.trim();
    if (!text) return;
    setAsk('');
    onRevise(text);
    onToast('회의에 의견을 전달했어요. 다시 정리할게요.');
  };

  const skip = () => {
    setVisible(total);
    setTab('report');
  };

  const stage = finished ? 3 : visible < teamSpeeches.length ? 1 : 2;

  const bridgeStates = Object.values(meeting.bridgeStatus ?? {});
  const bridgeChip =
    bridgeStates.length === 0
      ? null
      : bridgeStates.includes('pending')
        ? { text: '외부 AI 연결 중', cls: 'pill--sky' }
        : bridgeStates.includes('ok')
          ? { text: '외부 AI 참여', cls: 'pill--mint' }
          : { text: '외부 연결 실패 · 내장', cls: 'pill--peach' };

  const renderMsg = (s: Speech, idx: number, prev?: Speech) => {
    const e = expertOf(s.expertId);
    const isUser = s.kind === 'user';
    const alt = !isUser && prev && prev.expertId !== s.expertId && idx % 2 === 1;
    return (
      <div
        key={s.id}
        className={`msg ${alt ? 'msg--alt' : ''} ${isUser ? 'msg--user' : ''} ${s.kind === 'system' ? 'msg--system' : ''}`}
        data-testid="meeting-msg"
      >
        {!isUser && e && <Avatar expert={e} size={34} presence={s.id === current?.id && !finished ? 'talk' : 'idle'} />}
        <div className="msg-body">
          <div className="msg-name">
            {isUser ? '나' : e?.name ?? 'AI 직원'}
            {!isUser && e && <span className="msg-role">{DEPT_BY_KEY[e.dept].short}</span>}
            {isUser && <span className="msg-role">요청</span>}
            {s.via === 'bridge' && (
              <span className="revise-tag" style={{ color: '#237A5E', background: '#E8F8F1' }}>
                외부 AI
              </span>
            )}
            {s.round && s.round > 0 && !isUser && <span className="revise-tag">수정 반영</span>}
          </div>
          <div className="msg-bubble">{s.text}</div>
          <div className="msg-time">회의 {s.minute}분</div>
        </div>
      </div>
    );
  };

  return (
    <div className="main" data-testid="meeting-screen">
      <div className="meeting-head">
        <div className="back-row">
          <button type="button" className="icon-btn" onClick={onBack} aria-label="뒤로 가기" data-testid="meeting-back">
            <Icon name="back" size={19} color="#4A4757" />
          </button>
          <span className={`pill ${finished ? 'pill--done' : 'pill--sky'}`} data-testid="meeting-status">
            {finished ? '회의 완료' : stage === 1 ? '팀 소회의 중' : '합동 회의 중'}
          </span>
          <button
            type="button"
            className="icon-btn icon-btn--ghost"
            onClick={onCopyLink}
            aria-label="오피스 초대 링크 복사"
            data-testid="meeting-copy-link"
            title="오피스 초대 링크 복사"
          >
            <Icon name="share" size={18} color="#4A4757" />
          </button>
        </div>

        <h1 className="meeting-title" data-testid="meeting-topic">
          {meeting.analysis.subject}
        </h1>
        <div className="meta-chips" hidden={tab === 'report'}>
          <span className="pill pill--lav">{meeting.analysis.domainLabel}</span>
          <span className="pill">{meeting.analysis.audience.label}</span>
          <span className="pill">{meeting.analysis.goal.label}</span>
          {meeting.analysis.budgetZero && <span className="pill pill--peach">예산 0원</span>}
          <span className="pill">
            <Icon name="users" size={12} color="#8E8A99" /> {meeting.participants.length}명
          </span>
        </div>

        <div className="stage-bar">
          <span className={`stage-step ${stage === 1 ? 'stage-step--on' : 'stage-step--done'}`}>
            <span className="stage-num">{stage > 1 ? '✓' : '1'}</span> 팀 소회의
          </span>
          <span className={`stage-line ${stage >= 2 ? 'stage-line--done' : ''}`} />
          <span className={`stage-step ${stage === 2 ? 'stage-step--on' : stage > 2 ? 'stage-step--done' : ''}`}>
            <span className="stage-num">{stage > 2 ? '✓' : '2'}</span> 합동 회의
          </span>
          <span className={`stage-line ${stage >= 3 ? 'stage-line--done' : ''}`} />
          <span className={`stage-step ${stage === 3 ? 'stage-step--on' : ''}`}>
            <span className="stage-num">3</span> 보고서
          </span>
        </div>

        <div className="row-between" style={{ marginTop: 2 }} hidden={tab === 'report'}>
          <div className="ava-stack">
            {team
              .filter((e) => meeting.participants.includes(e.id))
              .slice(0, 6)
              .map((e) => (
                <Avatar key={e.id} expert={e} size={26} presence={presence[e.id]} />
              ))}
          </div>
          {bridgeChip && (
            <span className={`pill ${bridgeChip.cls}`} data-testid="bridge-status" style={{ marginLeft: 'auto', marginRight: 6 }}>
              <Icon name="chip" size={11} color="currentColor" /> {bridgeChip.text}
            </span>
          )}
          {!finished ? (
            <button type="button" className="team-toggle" onClick={skip} data-testid="skip-to-report">
              <Icon name="play" size={12} color="#3C86D6" /> 빠르게 결과 보기
            </button>
          ) : (
            <span className="hint" style={{ fontSize: 11 }}>
              {speaker ? `${speaker.name} ${PRESENCE_LABEL[presence[speaker.id] ?? 'idle']}` : '회의 정리 완료'}
            </span>
          )}
        </div>
      </div>

      <div className="tabs" role="tablist">
        <button
          type="button"
          className={`tab ${tab === 'team' ? 'tab--on' : ''}`}
          onClick={() => goTab('team')}
          role="tab"
          aria-selected={tab === 'team'}
          data-testid="tab-team"
        >
          팀 소회의
          <span className="pill" style={{ padding: '1px 6px', fontSize: 10, background: '#fff' }}>
            {Math.min(visible, teamSpeeches.length)}
          </span>
        </button>
        <button
          type="button"
          className={`tab ${tab === 'joint' ? 'tab--on' : ''}`}
          onClick={() => goTab('joint')}
          role="tab"
          aria-selected={tab === 'joint'}
          data-testid="tab-joint"
        >
          합동 회의
        </button>
        <button
          type="button"
          className={`tab ${tab === 'report' ? 'tab--on' : ''}`}
          onClick={() => goTab('report')}
          role="tab"
          aria-selected={tab === 'report'}
          data-testid="tab-report"
        >
          보고서
        </button>
      </div>

      {tab === 'team' && (
        <div className="team-panel" data-testid="team-panel">
          {DEPTS.map((d) => {
            const members = team.filter((e) => e.dept === d.key && meeting.participants.includes(e.id));
            if (!members.length) return null;
            const items = teamSpeeches.filter((s) => s.dept === d.key).slice(0, Math.max(0, visible));
            const typing = !finished && nextSpeaker?.stage === 'team' && nextSpeaker.dept === d.key;
            const open = openDepts.includes(d.key);
            const draft = meeting.teamDrafts.find((x) => x.dept === d.key);
            return (
              <section key={d.key} className="card" style={{ padding: 14 }} data-testid={`team-card-${d.key}`}>
                <div className="team-panel-head">
                  <span className="dept-dot" style={{ background: d.color }} />
                  <span className="team-panel-title">{d.name}</span>
                  <span className="team-panel-count">{items.length}개 발언</span>
                  <button
                    type="button"
                    className="team-toggle"
                    onClick={() =>
                      setOpenDepts((prev) => (prev.includes(d.key) ? prev.filter((x) => x !== d.key) : [...prev, d.key]))
                    }
                    aria-expanded={open}
                  >
                    {open ? '접기' : '펼치기'} <Icon name={open ? 'chevron' : 'chevron'} size={12} color="#3C86D6" />
                  </button>
                </div>
                {open && (
                  <>
                    <div className="thread" style={{ marginTop: 10 }}>
                      {items.map((s, i) => renderMsg(s, i, items[i - 1]))}
                      {typing && (
                        <div className="msg">
                          <Avatar expert={members[0]} size={34} presence="write" />
                          <div className="msg-body">
                            <div className="msg-name">
                              {members[0].name}
                              <span className="msg-role">{PRESENCE_LABEL.think}</span>
                            </div>
                            <div className="typing">
                              <i />
                              <i />
                              <i />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    {draft && items.length === teamSpeeches.filter((s) => s.dept === d.key).length && (
                      <div
                        style={{
                          marginTop: 12,
                          padding: '11px 12px',
                          borderRadius: 14,
                          background: `${d.color}12`,
                          border: `1px solid ${d.color}33`,
                        }}
                      >
                        <div style={{ fontSize: 10.5, fontWeight: 900, color: d.color }}>팀 초안</div>
                        <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 4 }}>{draft.title}</div>
                        <ul style={{ marginTop: 5, display: 'flex', flexDirection: 'column', gap: 3 }}>
                          {draft.points.map((p) => (
                            <li key={p} style={{ fontSize: 11.5, color: '#6E6A5E', paddingLeft: 11, position: 'relative' }}>
                              <span style={{ position: 'absolute', left: 0, top: 6, width: 4, height: 4, borderRadius: 9, background: d.color }} />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </section>
            );
          })}
        </div>
      )}

      {tab === 'joint' && (
        <div className="card" data-testid="joint-panel">
          <div className="sec">
            <div className="sec-title">
              <Icon name="users" size={16} color="#8B7CFF" /> 전체 합동 회의
            </div>
            <span className="pill pill--lav">{Math.min(Math.max(0, visible - teamSpeeches.length), jointSpeeches.length)}개 발언</span>
          </div>
          <div className="thread">
            {jointSpeeches.slice(0, Math.max(0, visible - teamSpeeches.length)).map((s, i, arr) => renderMsg(s, i, arr[i - 1]))}
            {!finished && nextSpeaker?.stage === 'joint' && (
              <div className="msg">
                <Avatar expert={expertOf(nextSpeaker.expertId) ?? team[0]} size={34} presence="write" />
                <div className="msg-body">
                  <div className="msg-name">
                    {expertOf(nextSpeaker.expertId)?.name ?? 'AI 직원'}
                    <span className="msg-role">작성 중</span>
                  </div>
                  <div className="typing">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            )}
          </div>
          {finished && (
            <button
              type="button"
              className="btn btn--soft btn--block"
              style={{ marginTop: 14 }}
              onClick={() => setTab('report')}
              data-testid="go-report"
            >
              최종 보고서 보기 <Icon name="arrow" size={16} color="#2F7ED1" />
            </button>
          )}
        </div>
      )}

      {tab === 'report' &&
        (finished ? (
          <ReportView meeting={meeting} team={team} onToggleCheck={onToggleCheck} onToast={onToast} />
        ) : (
          <div className="card">
            <div className="empty" style={{ padding: '18px 8px' }}>
              <span className="empty-icon">
                <Icon name="clock" size={22} color="#C3B8A6" />
              </span>
              회의가 끝나면 실행 보고서가 열려요.
              <br />
              지금 바로 보고 싶다면 아래 버튼을 눌러주세요.
            </div>
            <button type="button" className="btn btn--primary btn--block" onClick={skip}>
              빠르게 결과 보기
            </button>
          </div>
        ))}

      {guests.length > 0 && (
        <div className="card" data-testid="meeting-guests">
          <div className="sec">
            <div className="sec-title">
              <Icon name="users" size={16} color="#8B7CFF" /> 외부 참여자 발언
            </div>
            <span className="pill pill--lav">{guests.length}개</span>
          </div>
          {guests.slice(-4).map((g) => (
            <div key={g.id} className="guest-item">
              <span className="guest-avatar" style={{ width: 26, height: 26, fontSize: 11 }}>
                {g.senderName.slice(0, 1)}
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="guest-item-name">
                  {g.senderName}
                  {g.senderRole && <span className="msg-role">{g.senderRole}</span>}
                </div>
                <div className="guest-item-text">{g.text}</div>
              </div>
              {onApplyGuest && (
                <button type="button" className="chip" style={{ fontSize: 10.5, padding: '5px 9px' }} onClick={() => onApplyGuest(g.text)}>
                  회의에 반영
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'report' && finished && (
        <div className="card" data-testid="report-ask">
          <div className="sec">
            <div className="sec-title">
              <Icon name="refresh" size={16} color="#8B7CFF" /> 방향 바꿔 다시 정리
            </div>
          </div>
          <p className="hint" style={{ marginBottom: 10 }}>
            한마디 던지면 팀이 다시 회의해서 보고서를 고칩니다.
          </p>
          <div className="composer-box">
            <input
              value={ask}
              onChange={(e) => setAsk(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendAsk();
              }}
              placeholder="예) 예산은 0원으로 줄여줘"
              aria-label="방향 다시 요청"
              data-testid="ask-input"
            />
            <button type="button" className="send-btn" onClick={sendAsk} disabled={!ask.trim()} aria-label="의견 보내기" data-testid="ask-send">
              <Icon name="send" size={18} color="#fff" />
            </button>
          </div>
          <div className="chips" style={{ marginTop: 8 }}>
            {QUICK_ASKS.map((q) => (
              <button key={q} type="button" className="chip" onClick={() => setAsk(q)} style={{ fontSize: 11, padding: '6px 10px' }}>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {tab !== 'report' && (
        <div className="ask-bar">
          <div className="ask-row">
            <Icon name={finished ? 'refresh' : 'edit'} size={17} color="#B6B0A4" />
            <input
              value={ask}
              onChange={(e) => setAsk(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendAsk();
              }}
              placeholder={finished ? '방향을 바꾸고 싶다면 한마디 (예: 타깃을 10대로)' : '회의에 한마디 (예: 예산은 0원으로 줄여줘)'}
              aria-label="회의에 한마디"
              data-testid="ask-input"
            />
            <button type="button" className="ask-send" onClick={sendAsk} disabled={!ask.trim()} aria-label="의견 보내기" data-testid="ask-send">
              <Icon name="send" size={16} color="#fff" />
            </button>
          </div>
          {!finished && (
            <div className="chips">
              {QUICK_ASKS.map((q) => (
                <button key={q} type="button" className="chip" onClick={() => setAsk(q)} style={{ fontSize: 11, padding: '6px 10px' }}>
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default MeetingScreen;

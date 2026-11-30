import type { Expert, Meeting } from '../types';
import { DEPT_BY_KEY } from '../data/experts';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { formatDate } from '../lib/export';

interface ListProps {
  meetings: Meeting[];
  team: Expert[];
  onOpen: (id: string, tab?: 'team' | 'joint' | 'report') => void;
  onNew: () => void;
}

export function MeetingsScreen({ meetings, team, onOpen, onNew }: ListProps) {
  const sorted = [...meetings].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div className="main" data-testid="meetings-screen">
      <header className="greeting">
        <h1>
          회의 <span>기록</span>
        </h1>
        <p>지금까지 연 회의 {sorted.length}개. 진행 중인 회의는 이어서 볼 수 있어요.</p>
      </header>

      {sorted.length === 0 ? (
        <div className="card">
          <div className="empty">
            <span className="empty-icon">
              <Icon name="calendar" size={22} color="#C3B8A6" />
            </span>
            아직 회의가 없어요.
            <br />
            첫 회의를 열어 팀을 움직여보세요.
          </div>
          <button type="button" className="btn btn--primary btn--block" onClick={onNew}>
            새 회의 열기
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {sorted.map((m) => (
            <button
              key={m.id}
              type="button"
              className="meeting-card"
              onClick={() => onOpen(m.id, m.status === 'done' ? 'report' : 'team')}
              data-testid="meeting-list-item"
            >
              <div className="meeting-card-top">
                <div style={{ minWidth: 0 }}>
                  <div className="meeting-topic">{m.topic}</div>
                  <div className="meeting-sub" style={{ marginTop: 5 }}>
                    <Icon name="calendar" size={12} color="#BCB3A4" /> {formatDate(m.createdAt)}
                    <span className="pill" style={{ padding: '2px 7px' }}>
                      {m.analysis.domainLabel}
                    </span>
                    <span className={`pill ${m.status === 'done' ? 'pill--done' : 'pill--sky'}`} style={{ padding: '2px 7px' }}>
                      {m.status === 'done' ? '완료' : '진행 중'}
                    </span>
                  </div>
                </div>
                <Icon name="chevron" size={18} color="#BCB3A4" />
              </div>
              <div className="row-between">
                <div className="ava-stack">
                  {m.participants.slice(0, 5).map((id) => {
                    const e = team.find((x) => x.id === id);
                    return e ? <Avatar key={id} expert={e} size={22} /> : null;
                  })}
                </div>
                <span className="hint" style={{ fontSize: 11 }}>
                  {m.status === 'done' ? `전략 ${m.report.strategies.length}개 · 체크 ${m.report.checklist.length}개` : `${m.analysis.goal.label} 준비 중`}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ReportsScreen({ meetings, team, onOpen, onNew }: ListProps) {
  const reports = meetings.filter((m) => m.status === 'done').sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div className="main" data-testid="reports-screen">
      <header className="greeting">
        <h1>
          실행 <span>보고서</span>
        </h1>
        <p>회의에서 나온 전략과 체크리스트를 모았어요.</p>
      </header>

      {reports.length === 0 ? (
        <div className="card">
          <div className="empty">
            <span className="empty-icon">
              <Icon name="chart" size={22} color="#C3B8A6" />
            </span>
            아직 보고서가 없어요.
            <br />
            회의를 끝내면 요약과 실행 계획이 자동으로 정리됩니다.
          </div>
          <button type="button" className="btn btn--primary btn--block" onClick={onNew}>
            새 회의 열기
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {reports.map((m) => {
            const done = m.report.checklist.filter((c) => c.done).length;
            const totalC = m.report.checklist.length;
            return (
              <button key={m.id} type="button" className="meeting-card" onClick={() => onOpen(m.id, 'report')} data-testid="report-list-item">
                <div className="meeting-card-top">
                  <div style={{ minWidth: 0 }}>
                    <div className="meeting-topic">{m.report.title}</div>
                    <p className="hint" style={{ marginTop: 5, fontSize: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {m.report.headline}
                    </p>
                  </div>
                  <span className="pill pill--done" style={{ padding: '3px 8px' }}>
                    완료
                  </span>
                </div>
                <div className="row-between">
                  <div className="ava-stack">
                    {m.participants.slice(0, 5).map((id) => {
                      const e = team.find((x) => x.id === id);
                      return e ? <Avatar key={id} expert={e} size={22} /> : null;
                    })}
                  </div>
                  <span className="progress-label">
                    체크 {done}/{totalC}
                  </span>
                </div>
                <div className="progress">
                  <i style={{ width: `${totalC ? (done / totalC) * 100 : 0}%` }} />
                </div>
                <div className="meeting-sub" style={{ marginTop: 0 }}>
                  <Icon name="calendar" size={12} color="#BCB3A4" /> {formatDate(m.createdAt)} · {DEPT_BY_KEY[m.report.strategies[0]?.dept ?? 'strategy'].short} 리드
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Icon } from './Icons';
import { KIND_LABEL } from '../live/classify';
import { PALETTES, type LiveSession } from '../live/types';
import { formatDate, formatTime } from '../lib/export';

interface Props {
  sessions: LiveSession[];
  onOpen: (id: string) => void;
  onNew: () => void;
}

type Filter = 'all' | 'done' | 'running';

export function SessionsScreen({ sessions, onOpen, onNew }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const list = useMemo(() => {
    const sorted = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt);
    if (filter === 'all') return sorted;
    if (filter === 'done') return sorted.filter((s) => s.status === 'done');
    return sorted.filter((s) => s.status !== 'done');
  }, [sessions, filter]);

  return (
    <div className="main" data-testid="sessions-screen">
      <header className="greeting" style={{ paddingBottom: 2 }}>
        <h1 style={{ fontSize: 27 }}>
          만든 <span>결과물</span>
        </h1>
        <p>회의에서 나온 아이디어가 실제로 실행되는 웹앱·페이지로 남아 있어요.</p>
      </header>

      <div className="row-between">
        <div className="tabs">
          {([
            ['all', '전체'],
            ['running', '진행 중'],
            ['done', '완료'],
          ] as [Filter, string][]).map(([k, label]) => (
            <button key={k} type="button" className={`tab ${filter === k ? 'tab--on' : ''}`} onClick={() => setFilter(k)}>
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="team-toggle" onClick={onNew} data-testid="sessions-new">
          <Icon name="plus" size={13} color="#3C86D6" strokeWidth={2.6} /> 새 작업
        </button>
      </div>

      {list.length === 0 ? (
        <div className="card">
          <div className="empty">
            <span className="empty-icon">
              <Icon name="code" size={22} color="#C3B8A6" />
            </span>
            아직 만든 결과물이 없어요.
            <br />
            오피스에서 주제를 적으면 회의부터 실행까지 자동으로 완성합니다.
            <br />
            <button type="button" className="btn btn--primary btn--sm" style={{ marginTop: 12 }} onClick={onNew}>
              첫 작업 시작하기
            </button>
          </div>
        </div>
      ) : (
        <div className="session-grid">
          {list.map((s) => {
            const p = PALETTES[s.spec.palette];
            return (
              <button key={s.id} type="button" className="session-big" onClick={() => onOpen(s.id)} data-testid="session-card">
                <div className="session-big-preview" style={{ background: `linear-gradient(140deg, ${p.bg}, ${p.soft} 55%, ${p.primary}2E)` }}>
                  <div className="mini-page" style={{ background: p.surface, color: p.ink }}>
                    <span className="mini-bar" style={{ background: p.primary }} />
                    <b>{s.spec.brand}</b>
                    <i style={{ background: p.line }} />
                    <i style={{ background: p.line, width: '62%' }} />
                    <div className="mini-cards">
                      <span style={{ background: p.soft }} />
                      <span style={{ background: p.soft }} />
                    </div>
                    <em style={{ background: p.primary }} />
                  </div>
                  <span className="session-kind">{KIND_LABEL[s.spec.kind]}</span>
                </div>
                <div className="session-big-meta">
                  <b>{s.spec.title}</b>
                  <span>
                    {formatDate(s.updatedAt)} {formatTime(s.updatedAt)} · v{s.versions.length} · {s.spec.features.length}개 구성
                  </span>
                </div>
                <span className={`pill ${s.status === 'done' ? 'pill--done' : 'pill--sky'}`}>
                  {s.status === 'done' ? '실행 완료' : s.status === 'paused' ? '멈춤' : '진행 중'}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SessionsScreen;

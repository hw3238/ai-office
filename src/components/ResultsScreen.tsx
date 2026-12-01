import { useMemo, useState } from 'react';
import type { Expert } from '../types';
import type { LiveSession } from '../live/types';
import { buildApp } from '../live/builder';
import { fileNameOf, KIND_LABEL } from '../live/classify';
import { buildDoc, featureName } from '../live/doc';
import { PALETTES } from '../live/types';
import { downloadFile, formatTime } from '../lib/export';
import { Icon } from './Icons';

interface ListProps {
  sessions: LiveSession[];
  onOpen: (id: string) => void;
  onOpenMap: () => void;
}

export function ResultsScreen({ sessions, onOpen, onOpenMap }: ListProps) {
  const list = sessions.filter((s) => !s.askOnly).sort((a, b) => b.updatedAt - a.updatedAt);
  return (
    <div className="main results-screen" data-testid="results-screen">
      <header className="results-head">
        <div>
          <span className="chat-eyebrow">실행 결과</span>
          <h1>만든 결과물 {list.length}개</h1>
          <p>카드를 누르면 지금 바로 실행되는 화면과 코드를 볼 수 있어요.</p>
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onOpenMap} data-testid="results-map">
          오피스 맵
        </button>
      </header>

      {list.length === 0 ? (
        <div className="card results-empty">
          <span className="empty-icon">
            <Icon name="sparkle" size={22} color="#C3B8A6" />
          </span>
          <b>아직 만든 결과물이 없어요</b>
          <p>오피스 맵에서 말을 걸면 직원들이 실제로 동작하는 결과물까지 만듭니다.</p>
          <button type="button" className="btn btn--soft btn--sm" onClick={onOpenMap}>
            오피스로 가기
          </button>
        </div>
      ) : (
        <div className="result-grid">
          {list.map((s) => {
            const p = PALETTES[s.spec.palette];
            return (
              <button key={s.id} type="button" className="result-item" onClick={() => onOpen(s.id)} data-testid="result-item">
                <span className="result-thumb" style={{ background: `linear-gradient(135deg, ${p.soft}, ${p.primary}33)` }}>
                  <b>{s.spec.brand.slice(0, 2)}</b>
                  <em>{KIND_LABEL[s.spec.kind]}</em>
                </span>
                <span className="result-meta">
                  <b>{s.spec.title}</b>
                  <span>{s.analysis.audience.label} · v{s.versions.length} · 실행 {s.runs}회</span>
                  <span className="result-time">{formatTime(s.updatedAt)}</span>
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
  );
}

interface ViewProps {
  session: LiveSession;
  team: Expert[];
  onBack: () => void;
  onOpenChat: () => void;
  onToast: (m: string) => void;
}

export function ResultView({ session, team, onBack, onOpenChat, onToast }: ViewProps) {
  const [tab, setTab] = useState<'preview' | 'code' | 'doc'>('preview');
  const html = useMemo(() => buildApp(session.spec), [session.spec]);
  const doc = useMemo(() => buildDoc(session), [session]);
  const palette = PALETTES[session.spec.palette];
  const running = session.status === 'running';

  const download = () => {
    downloadFile(fileNameOf(session.spec), html, 'text/html;charset=utf-8');
    onToast('결과물 HTML을 내려받았어요.');
  };

  return (
    <div className="main result-view" data-testid="result-view">
      <div className="result-view-head">
        <button type="button" className="icon-btn icon-btn--ghost" onClick={onBack} aria-label="목록으로" data-testid="result-back">
          <Icon name="back" size={18} color="#4A4757" />
        </button>
        <div className="result-view-title">
          <h1 data-testid="result-title">{session.spec.title}</h1>
          <span className="result-view-meta">
            {KIND_LABEL[session.spec.kind]} · {palette.name} · v{session.versions.length} · 실행 {session.runs}회
          </span>
        </div>
        <span className={`pill ${running ? 'pill--sky' : 'pill--done'}`}>{running ? '진행 중' : '실행 완료'}</span>
      </div>

      <div className="result-tabs">
        {(['preview', 'code', 'doc'] as const).map((k) => (
          <button key={k} type="button" className={`atab ${tab === k ? 'atab--on' : ''}`} onClick={() => setTab(k)} data-testid={`artifact-tab-${k}`}>
            {k === 'preview' ? '미리보기' : k === 'code' ? '코드' : '기획 메모'}
          </button>
        ))}
        <div className="result-tabs-actions">
          <button type="button" className="icon-btn icon-btn--sm" onClick={download} aria-label="HTML 내려받기" data-testid="artifact-download">
            <Icon name="download" size={15} color="#4A4757" />
          </button>
          <button type="button" className="btn btn--soft btn--sm" onClick={onOpenChat}>
            대화로
          </button>
        </div>
      </div>

      {tab === 'preview' && (
        <div className="card result-preview">
          <div className="frame-bar">
            <span />
            <span />
            <span />
            <b>{fileNameOf(session.spec)}</b>
            <i>{running ? '라이브' : '실행 중'}</i>
          </div>
          {session.runs > 0 ? (
            <iframe
              title="결과물 미리보기"
              data-testid="artifact-frame"
              className="result-iframe artifact-frame"
              sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock"
              srcDoc={html}
              key={`${session.versions.length}-${session.runs}`}
            />
          ) : (
            <div className="artifact-skeleton" data-testid="artifact-building">
              <div className="sk-line w70" />
              <div className="sk-line w45" />
              <div className="sk-grid">
                <div />
                <div />
                <div />
              </div>
              <b>동료들이 화면을 만들고 있어요</b>
            </div>
          )}
        </div>
      )}

      {tab === 'code' && (
        <div className="card result-pane">
          <div className="code-bar">
            <span>
              {fileNameOf(session.spec)} · {Math.round(html.length / 1024)}KB
            </span>
            <button
              type="button"
              className="chip"
              onClick={() => {
                navigator.clipboard?.writeText(html).then(
                  () => onToast('코드를 복사했어요.'),
                  () => onToast('복사가 막혀 있어요. 코드를 직접 선택해 주세요.'),
                );
              }}
            >
              코드 복사
            </button>
          </div>
          <pre className="code" data-testid="artifact-code">
            {html}
          </pre>
        </div>
      )}

      {tab === 'doc' && (
        <div className="card result-pane">
          <div className="code-bar">
            <span>기획 메모 · 마크다운</span>
            <button
              type="button"
              className="chip"
              onClick={() => {
                downloadFile(`${session.spec.brand}-기획메모.md`, doc, 'text/markdown;charset=utf-8');
                onToast('기획 메모를 내려받았어요.');
              }}
            >
              메모 내려받기
            </button>
          </div>
          <pre className="doc" data-testid="artifact-doc">
            {doc}
          </pre>
        </div>
      )}

      <div className="card done-card" data-testid="done-report">
        <div className="sec">
          <div className="sec-title">
            <Icon name="check" size={16} color="#2F9D7C" /> 완료 보고
          </div>
          <span className="pill pill--mint">{session.versions.length}개 버전 · {session.runs}회 실행</span>
        </div>
        <p className="done-lead">
          {KIND_LABEL[session.spec.kind]} <b>{session.spec.title}</b> — {session.spec.features.length}개 구성, {palette.name} 톤,{' '}
          {session.analysis.audience.label} 기준.
        </p>
        <ul className="done-list">
          {session.spec.features.slice(0, 8).map((f) => (
            <li key={f}>✓ {featureName(f)}</li>
          ))}
        </ul>
        <p className="result-team-line">
          만든 사람 · {team.filter((e) => session.participants.includes(e.id)).map((e) => e.name).join(', ')}
        </p>
      </div>
    </div>
  );
}

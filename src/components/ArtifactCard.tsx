import { useMemo, useState } from 'react';
import type { LiveSession } from '../live/types';
import { buildApp } from '../live/builder';
import { fileNameOf, KIND_LABEL } from '../live/classify';
import { downloadFile } from '../lib/export';
import { Icon } from './Icons';

interface Props {
  session: LiveSession;
  running?: boolean;
  onExpand?: () => void;
  onToast?: (m: string) => void;
  compact?: boolean;
}

/** 대화 흐름 속에 바로 붙는 결과물 카드 — 라이브 미리보기 · 크게 보기 · HTML · 코드 */
export function ArtifactCard({ session, running, onExpand, onToast, compact }: Props) {
  const [showCode, setShowCode] = useState(false);
  const html = useMemo(() => buildApp(session.spec), [session.spec]);
  const version = session.versions.length;
  const ready = session.runs > 0;

  const download = () => {
    downloadFile(fileNameOf(session.spec), html, 'text/html;charset=utf-8');
    onToast?.('결과물 HTML을 내려받았어요.');
  };

  return (
    <article className={`artifact-card ${compact ? 'artifact-card--compact' : ''}`} data-testid="artifact-card">
      <header className="artifact-card-head">
        <span className="artifact-card-badge">
          <Icon name="code" size={12} color="#2F9D7C" /> 결과물
        </span>
        <b className="artifact-card-title">{session.spec.title}</b>
        <span className="artifact-card-ver" data-testid="artifact-version">
          v{version}
        </span>
        <span className={`pill ${running ? 'pill--sky' : 'pill--done'}`} style={{ fontSize: 9.5 }}>
          {running ? '라이브' : '실행 완료'}
        </span>
      </header>

      <div className="artifact-card-frame">
        {ready ? (
          <iframe
            title="결과물 미리보기"
            data-testid="artifact-frame"
            className="artifact-iframe"
            sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock"
            srcDoc={html}
            key={`${version}-${session.runs}`}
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
            <span>{session.logs[session.logs.length - 1]?.label ?? '레이아웃 잡는 중'}</span>
          </div>
        )}
      </div>

      <footer className="artifact-card-foot">
        <span className="artifact-file">{fileNameOf(session.spec)} · {KIND_LABEL[session.spec.kind]}</span>
        <div className="artifact-card-actions">
          <button type="button" onClick={() => setShowCode((v) => !v)} data-testid="artifact-code" aria-expanded={showCode}>
            <Icon name="code" size={13} color="#5C5548" /> 코드
          </button>
          <button type="button" onClick={download} data-testid="artifact-download">
            <Icon name="download" size={13} color="#5C5548" /> HTML
          </button>
          <button type="button" className="artifact-expand" onClick={onExpand} data-testid="artifact-expand">
            <Icon name="expand" size={13} color="#fff" /> 크게 보기
          </button>
        </div>
      </footer>

      {showCode && (
        <pre className="artifact-code" data-testid="artifact-code-view">
          {html}
        </pre>
      )}
    </article>
  );
}

export default ArtifactCard;

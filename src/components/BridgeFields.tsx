import { useState } from 'react';
import type { BridgeConfig, Expert } from '../types';
import { testBridge } from '../lib/bridge';
import { Icon } from './Icons';

interface BridgeFieldsProps {
  expert: Expert;
  value: BridgeConfig;
  onChange: (next: BridgeConfig) => void;
}

const SAMPLE = `POST {주소}
Authorization: Bearer {토큰}   (선택)
{ "prompt": "…", "history": [{ "sender": "코타", "text": "…" }], "sender": { "id": "hark", "name": "하크" } }

응답
{ "reply": "발언 내용 또는 '연결되었습니다'" }`;

export function BridgeFields({ expert, value, onChange }: BridgeFieldsProps) {
  const [busy, setBusy] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const runTest = async () => {
    setBusy(true);
    const res = await testBridge(expert, value);
    onChange({
      ...value,
      status: res.ok ? 'ok' : 'fail',
      lastChecked: Date.now(),
      lastError: res.ok ? undefined : res.error,
      lastReply: res.ok ? res.reply : undefined,
    });
    setBusy(false);
  };

  return (
    <div data-testid="bridge-fields">
      <div className="row-between" style={{ marginTop: 6 }}>
        <div>
          <div className="list-row-label">외부 AI 브릿지 사용</div>
          <div className="list-row-sub">이 직원의 발언을 외부 엔드포인트에서 받아옵니다</div>
        </div>
        <button
          type="button"
          className={`switch ${value.enabled ? 'on' : ''}`}
          onClick={() => onChange({ ...value, enabled: !value.enabled })}
          aria-pressed={value.enabled}
          aria-label="외부 AI 브릿지 사용"
          data-testid="bridge-switch"
        >
          <i />
        </button>
      </div>

      {value.enabled && (
        <>
          <div className="field">
            <label className="field-label" htmlFor="bridge-url">
              엔드포인트 주소
            </label>
            <input
              id="bridge-url"
              value={value.url}
              onChange={(e) => onChange({ ...value, url: e.target.value.trim(), status: 'untested' })}
              placeholder="https://내-AI.example.com/chat"
              inputMode="url"
              autoComplete="off"
              data-testid="bridge-url"
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="bridge-token">
              Bearer 토큰 / API 키 (선택)
            </label>
            <input
              id="bridge-token"
              type="password"
              value={value.token}
              onChange={(e) => onChange({ ...value, token: e.target.value.trim(), status: 'untested' })}
              placeholder="이 기기에만 저장됩니다"
              autoComplete="off"
              data-testid="bridge-token"
            />
          </div>

          <div className="row-between" style={{ marginTop: 10 }}>
            <button type="button" className="btn btn--soft btn--sm" onClick={runTest} disabled={busy || !value.url} data-testid="bridge-test">
              {busy ? (
                <>
                  <span className="spinner" /> 연결 확인 중
                </>
              ) : (
                <>
                  <Icon name="refresh" size={14} color="#2F7ED1" /> 연결 테스트
                </>
              )}
            </button>
            <button type="button" className="sec-more" onClick={() => setShowSample((v) => !v)}>
              주고받는 형식 {showSample ? '숨기기' : '보기'}
            </button>
          </div>

          {showSample && (
            <pre
              style={{
                marginTop: 8,
                padding: '10px 12px',
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: 12,
                fontSize: 10.5,
                lineHeight: 1.6,
                color: '#6E6A5E',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
              }}
            >
              {SAMPLE}
            </pre>
          )}

          {value.status !== 'untested' && (
            <div
              style={{
                marginTop: 10,
                padding: '10px 12px',
                borderRadius: 12,
                background: value.status === 'ok' ? '#E8F8F1' : '#FFF0EB',
                color: value.status === 'ok' ? '#237A5E' : '#C25238',
                fontSize: 11.5,
                lineHeight: 1.55,
                fontWeight: 700,
              }}
              data-testid="bridge-result"
            >
              {value.status === 'ok' ? (
                <>연결됐어요 · 응답 “{value.lastReply?.slice(0, 60)}”</>
              ) : (
                <>
                  연결하지 못했어요 · {value.lastError}
                  <br />
                  <span style={{ fontWeight: 600, opacity: 0.85 }}>
                    브라우저에서 직접 호출하므로 엔드포인트가 허용 오리진(접근 제어 허용)을 열어야 해요. 실패해도 내장 응답으로 회의가 이어집니다.
                  </span>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default BridgeFields;

import { useEffect, useState } from 'react';
import { Icon } from './Icons';

interface Props {
  onSend: (text: string) => void;
  chips?: string[];
  placeholder?: string;
  hint?: string;
  compact?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
}

/** 하단 고정 입력창 — 지금 대화하듯 지시하면 직원들이 바로 움직인다 */
export function Composer({ onSend, chips = [], placeholder, hint, compact, disabled, autoFocus }: Props) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!autoFocus) return;
    const el = document.querySelector<HTMLInputElement>('[data-testid="live-input"]');
    el?.focus();
  }, [autoFocus]);

  const submit = (value?: string) => {
    const clean = (value ?? text).trim();
    if (!clean) return;
    setText('');
    onSend(clean);
  };

  return (
    <div className={`composer-bar ${compact ? 'composer-bar--compact' : ''}`} data-testid="composer">
      {chips.length > 0 && (
        <div className="composer-chips" role="list">
          {chips.map((c) => (
            <button key={c} type="button" className="chip" onClick={() => submit(c)} data-testid="quick-chip">
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="composer-input">
        <span className="composer-ic">
          <Icon name="sparkle" size={16} color="#C9A36A" />
        </span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
          }}
          placeholder={placeholder ?? '예: 2030 직장인 구독 앱 랜딩페이지 만들어줘'}
          aria-label="업무 지시"
          data-testid="live-input"
          autoComplete="off"
        />
        <button
          type="button"
          className="composer-send"
          onClick={() => submit()}
          disabled={disabled || !text.trim()}
          aria-label="지시 보내기"
          data-testid="live-send"
        >
          <Icon name="arrow" size={18} color="#fff" strokeWidth={2.4} />
        </button>
      </div>
      {hint && <p className="composer-hint">{hint}</p>}
    </div>
  );
}

export default Composer;

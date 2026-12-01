import { useState } from 'react';
import type { Expert } from '../types';
import type { LiveSession } from '../live/types';
import { activityLine, phaseOfSession } from '../live/answer';
import { ClayFace } from '../diorama/Clay';
import { DEPT_BY_KEY } from '../data/experts';
import { Icon } from './Icons';

interface Props {
  expert: Expert;
  session: LiveSession | null;
  team: Expert[];
  onSend: (text: string, to: string) => void;
  onClose: () => void;
  onOpenChat: () => void;
  onEdit?: (id: string) => void;
}

const QUICK = ['지금 뭐 하고 있어?', '맡은 부분 먼저 끝내줘', '이 화면 다시 봐줘', '조금 더 다듬어줘'];

export function AgentDirectSheet({ expert, session, onSend, onClose, onOpenChat, onEdit }: Props) {
  const [text, setText] = useState('');
  const phase = phaseOfSession(session);
  const last = session ? [...session.messages].reverse().find((m) => m.actor === expert.id && m.kind !== 'system') : undefined;
  const status = phase === 'meet' ? '대회의실 회의 중' : phase === 'work' ? '작업석 실행 중' : '대기 중';

  const submit = (value?: string) => {
    const clean = (value ?? text).trim();
    if (!clean) return;
    onSend(clean, expert.id);
    setText('');
    onClose();
  };

  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div className="sheet agent-sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${expert.name} 1:1 직통 지시`} data-testid="agent-sheet">
        <div className="sheet-handle" />
        <div className="agent-sheet-head">
          <span className="agent-sheet-face" style={{ ['--c' as string]: expert.color }}>
            <ClayFace name={expert.name} color={expert.color} size={58} id={expert.id} />
          </span>
          <div className="agent-sheet-id">
            <b>{expert.name}</b>
            <span>{expert.role} · {DEPT_BY_KEY[expert.dept].short}</span>
            <span className={`pill ${phase === 'idle' ? 'pill--mint' : 'pill--sky'}`} data-testid="agent-sheet-status">
              <i className="sdot" /> {status}
            </span>
          </div>
          <button type="button" className="icon-btn icon-btn--sm" onClick={onClose} aria-label="닫기">
            <Icon name="close" size={16} color="#4A4757" />
          </button>
        </div>

        <p className="agent-sheet-activity">
          <Icon name="sparkle" size={13} color="#C9A36A" /> {activityLine(expert.id, phase)}
        </p>

        {last && (
          <div className="agent-sheet-last">
            <span>최근 한마디</span>
            <p>{last.text}</p>
            <em>{phase === 'idle' ? '대기 중' : '지금 진행 중'}</em>
          </div>
        )}

        <div className="agent-sheet-quick">
          {QUICK.map((q) => (
            <button key={q} type="button" className="chip" onClick={() => submit(q)} data-testid="agent-quick">
              {q}
            </button>
          ))}
        </div>

        <div className="agent-sheet-input">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
            }}
            placeholder={`${expert.name}에게 바로 지시하기 (예: 첫 화면 문구 더 짧게)`}
            aria-label={`${expert.name}에게 직통 지시`}
            data-testid="agent-sheet-input"
            autoComplete="off"
          />
          <button type="button" className="agent-sheet-send" onClick={() => submit()} disabled={!text.trim()} aria-label="직통 지시 보내기" data-testid="agent-sheet-send">
            <Icon name="send" size={15} color="#fff" />
          </button>
        </div>

        <div className="agent-sheet-foot">
          <button type="button" className="btn btn--soft btn--sm" onClick={() => { onClose(); onOpenChat(); }} data-testid="agent-open-chat">
            실시간 대화에서 보기
          </button>
          {onEdit && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => { onClose(); onEdit(expert.id); }}>
              프로필 수정
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default AgentDirectSheet;

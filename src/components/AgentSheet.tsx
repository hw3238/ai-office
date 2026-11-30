import { useState } from 'react';
import type { Dept, Expert } from '../types';
import { DEPTS, DEPT_BY_KEY } from '../data/experts';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { BridgeFields } from './BridgeFields';
import { defaultBridge } from '../lib/bridge';

interface AgentSheetProps {
  expert: Expert;
  onClose: () => void;
  onSave: (expert: Expert) => void;
  onRemove: (id: string) => void;
}

export function AgentSheet({ expert, onClose, onSave, onRemove }: AgentSheetProps) {
  const [name, setName] = useState(expert.name);
  const [role, setRole] = useState(expert.role);
  const [dept, setDept] = useState<Dept>(expert.dept);
  const [expertise, setExpertise] = useState(expert.expertise.join(', '));
  const [bridge, setBridge] = useState(expert.bridge ?? defaultBridge());

  const preview: Expert = {
    ...expert,
    name: name.trim() || expert.name,
    role: role.trim() || expert.role,
    dept,
    expertise: expertise
      .split(/[,·/]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5),
    bridge,
  };

  const save = () => {
    onSave(preview);
    onClose();
  };

  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="AI 직원 설정" data-testid="agent-sheet">
        <div className="sheet-handle" />
        <div className="row-between">
          <div>
            <div className="sheet-title">AI 직원 설정</div>
            <div className="sheet-sub">내장 엔진으로 쓰거나, 외부 AI를 연결해 회의에 참여시킬 수 있어요.</div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
            <Icon name="close" size={17} color="#4A4757" />
          </button>
        </div>

        <div className="preview-card">
          <Avatar expert={preview} size={52} ring />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 900 }}>
              {preview.name}
              {bridge.enabled && (
                <span className="pill pill--mint" style={{ marginLeft: 6, padding: '1px 7px', fontSize: 9.5 }}>
                  외부 AI
                </span>
              )}
            </div>
            <div className="hint" style={{ fontSize: 11.5 }}>
              {DEPT_BY_KEY[dept].name} · {preview.role}
            </div>
            <div style={{ fontSize: 10.5, color: '#9C9485', marginTop: 3, fontWeight: 700 }}>
              {preview.expertise.length ? preview.expertise.join(', ') : '전문 분야 미지정'}
            </div>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="agent-name">
            이름
          </label>
          <input id="agent-name" value={name} onChange={(e) => setName(e.target.value.slice(0, 10))} />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="agent-role">
            직책
          </label>
          <input id="agent-role" value={role} onChange={(e) => setRole(e.target.value.slice(0, 24))} />
        </div>
        <div className="field">
          <span className="field-label">부서</span>
          <div className="segment">
            {DEPTS.map((d) => (
              <button key={d.key} type="button" className={dept === d.key ? 'on' : ''} onClick={() => setDept(d.key)}>
                {d.short}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label className="field-label" htmlFor="agent-exp">
            전문 분야
          </label>
          <input id="agent-exp" value={expertise} onChange={(e) => setExpertise(e.target.value)} placeholder="쉼표로 구분" />
        </div>

        <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
          <div className="sec" style={{ marginBottom: 4 }}>
            <div className="sec-title" style={{ fontSize: 13.5 }}>
              <Icon name="chip" size={15} color="#8B7CFF" /> 연결 방식
            </div>
            <span className={`pill ${bridge.enabled ? 'pill--mint' : 'pill--sky'}`}>{bridge.enabled ? '외부 AI 브릿지' : '내장 에이전트'}</span>
          </div>
          <BridgeFields expert={preview} value={bridge} onChange={setBridge} />
        </div>

        <div className="row-between" style={{ marginTop: 16, gap: 8 }}>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onRemove(expert.id)} style={{ color: '#C25238' }}>
            <Icon name="trash" size={14} color="#C25238" /> 내보내기
          </button>
          <button type="button" className="btn btn--primary" style={{ height: 46, padding: '0 22px' }} onClick={save} data-testid="agent-save">
            저장
          </button>
        </div>
      </div>
    </div>
  );
}

export default AgentSheet;

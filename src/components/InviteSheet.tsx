import { useState } from 'react';
import type { BridgeConfig, Dept, Expert } from '../types';
import { AVATAR_COLORS, DEPTS, DEFAULT_TEAM } from '../data/experts';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { BridgeFields } from './BridgeFields';
import { defaultBridge } from '../lib/bridge';

interface InviteSheetProps {
  team: Expert[];
  onClose: () => void;
  onAdd: (e: Expert) => void;
}

const TONES = [
  { key: 'warm', label: '다정한', desc: '먼저 공감하고 부드럽게 정리해요' },
  { key: 'sharp', label: '날카로운', desc: '근거 없는 말은 바로 지적해요' },
  { key: 'fun', label: '유쾌한', desc: '농담 속에 핵심을 꽂아요' },
  { key: 'calm', label: '차분한', desc: '숫자와 순서로 조용히 설득해요' },
];

export function InviteSheet({ team, onClose, onAdd }: InviteSheetProps) {
  const [name, setName] = useState('');
  const [dept, setDept] = useState<Dept>('marketing');
  const [role, setRole] = useState('');
  const [expertise, setExpertise] = useState('');
  const [tone, setTone] = useState('warm');
  const [color, setColor] = useState(AVATAR_COLORS[1]);
  const [bridge, setBridge] = useState<BridgeConfig>(defaultBridge());

  const toneInfo = TONES.find((t) => t.key === tone) ?? TONES[0];
  const preview: Expert = {
    id: 'preview',
    name: name.trim() || '새 직원',
    role: role.trim() || '전문 파트너',
    dept,
    personality: toneInfo.desc,
    traits: [toneInfo.label],
    expertise: expertise
      .split(/[,·/]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 4),
    color,
    glyph: (name.trim() || '새').slice(0, 1),
    custom: true,
    bridge,
  };

  const bridgeInvalid = bridge.enabled && !bridge.url.trim();

  const submit = () => {
    if (!name.trim() || bridgeInvalid) return;
    const id = `custom-${Date.now().toString(36)}`;
    onAdd({ ...preview, id, name: name.trim() });
    onClose();
  };

  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="AI 직원 초대" data-testid="invite-sheet">
        <div className="sheet-handle" />
        <div className="row-between">
          <div>
            <div className="sheet-title">AI 직원 초대하기</div>
            <div className="sheet-sub">이름과 전문 분야를 정하면 회의에 바로 합류해요.</div>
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
              {DEPT_LABEL(dept)} · {preview.role}
            </div>
            <div style={{ fontSize: 10.5, color: '#9C9485', marginTop: 3, fontWeight: 700 }}>
              {toneInfo.label} 톤 · {preview.expertise.length ? preview.expertise.join(', ') : '전문 분야 미지정'}
            </div>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="invite-name">
            이름
          </label>
          <input
            id="invite-name"
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 10))}
            placeholder="예) 유나"
            data-testid="invite-name"
          />
        </div>

        <div className="field">
          <span className="field-label">부서</span>
          <div className="segment" data-testid="invite-dept">
            {DEPTS.map((d) => (
              <button key={d.key} type="button" className={dept === d.key ? 'on' : ''} onClick={() => setDept(d.key)}>
                {d.short}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="invite-role">
            직책
          </label>
          <input
            id="invite-role"
            value={role}
            onChange={(e) => setRole(e.target.value.slice(0, 20))}
            placeholder="예) 커뮤니티 매니저"
            data-testid="invite-role"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="invite-exp">
            전문 분야
          </label>
          <input
            id="invite-exp"
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            placeholder="예) 커뮤니티 운영, 댓글 응대, 팬덤 분석"
            data-testid="invite-exp"
          />
        </div>

        <div className="field">
          <span className="field-label">성격 톤</span>
          <div className="segment" data-testid="invite-tone">
            {TONES.map((t) => (
              <button key={t.key} type="button" className={tone === t.key ? 'on' : ''} onClick={() => setTone(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span className="field-label">아바타 색</span>
          <div className="color-row">
            {AVATAR_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`color-dot ${color === c ? 'on' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
                aria-label={`아바타 색 ${c}`}
              />
            ))}
          </div>
        </div>

        <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
          <div className="sec" style={{ marginBottom: 4 }}>
            <div className="sec-title" style={{ fontSize: 13.5 }}>
              <Icon name="chip" size={15} color="#8B7CFF" /> 연결 방식
            </div>
            <span className={`pill ${bridge.enabled ? 'pill--mint' : 'pill--sky'}`}>{bridge.enabled ? '외부 AI' : '내장'}</span>
          </div>
          <BridgeFields expert={preview} value={bridge} onChange={setBridge} />
        </div>

        {bridgeInvalid && (
          <p className="hint" style={{ color: '#C25238', marginTop: 10, fontSize: 11.5 }}>
            외부 AI를 쓰려면 엔드포인트 주소를 입력해 주세요. 주소를 비우면 내장 에이전트로 합류합니다.
          </p>
        )}

        <div className="row-between" style={{ marginTop: 16, gap: 8 }}>
          <span className="hint" style={{ fontSize: 11 }}>
            지금 팀 {team.length}명 · 기본 팀 {DEFAULT_TEAM.length}명
          </span>
          <button
            type="button"
            className="btn btn--primary"
            style={{ height: 46, padding: '0 22px' }}
            onClick={submit}
            disabled={!name.trim() || bridgeInvalid}
            data-testid="invite-submit"
          >
            <Icon name="plus" size={16} color="#fff" /> 팀에 추가
          </button>
        </div>
      </div>
    </div>
  );
}

function DEPT_LABEL(d: Dept): string {
  return d === 'strategy' ? '전략·기획실' : d === 'marketing' ? '마케팅·그로스팀' : '디자인·개발팀';
}

export default InviteSheet;

import { useState } from 'react';
import type { AppState } from '../types';
import { DEPTS, DEPT_BY_KEY, teamOf } from '../data/experts';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { APP_VERSION, APK_URL, WEB_URL } from '../store';

interface ProfileScreenProps {
  state: AppState;
  updateInfo: { version: string; size: string } | null;
  onCheckUpdate: () => void;
  onInvite: () => void;
  onRemove: (id: string) => void;
  onEditExpert: (id: string) => void;
  onChange: (patch: Partial<AppState>) => void;
  onReset: () => void;
  onToast: (msg: string) => void;
  onOpenMeeting: (id: string, tab?: 'team' | 'joint' | 'report') => void;
}

export function ProfileScreen({
  state,
  updateInfo,
  onCheckUpdate,
  onInvite,
  onRemove,
  onEditExpert,
  onChange,
  onReset,
  onToast,
  onOpenMeeting,
}: ProfileScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [llmDraft, setLlmDraft] = useState(state.llm);
  const reports = state.meetings.filter((m) => m.status === 'done');

  const saveLlm = () => {
    onChange({ llm: llmDraft });
    onToast(
      llmDraft.useLlm && llmDraft.key
        ? '실시간 모델 설정을 저장했어요. 새 회의부터 적용됩니다.'
        : '내장 엔진으로 진행합니다. 언제든 바꿀 수 있어요.',
    );
  };

  return (
    <div className="main" data-testid="profile-screen">
      <div className="profile-head">
        <span className="profile-ava">{(state.userName || '나').slice(0, 1)}</span>
        <div style={{ minWidth: 0, flex: 1 }}>
          <input
            value={state.userName}
            onChange={(e) => onChange({ userName: e.target.value.slice(0, 12) })}
            aria-label="이름"
            style={{
              border: 0,
              background: 'transparent',
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              outline: 'none',
              width: '100%',
              padding: 0,
            }}
          />
          <div className="hint" style={{ fontSize: 11.5, marginTop: 3 }}>
            AI 오피스 대표 · 회의 {state.meetings.length}개 · 보고서 {reports.length}개
          </div>
        </div>
        <span className="pill pill--lav">무료</span>
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="users" size={17} color="#5AA9FF" /> 팀 구성
          </div>
          <button type="button" className="team-toggle" onClick={onInvite} data-testid="invite-open-2">
            <Icon name="plus" size={13} color="#3C86D6" strokeWidth={2.6} /> 초대하기
          </button>
        </div>
        <div className="dept-group">
          {DEPTS.map((d) => {
            const members = teamOf(state.team, d.key);
            if (!members.length) return null;
            return (
              <div key={d.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div className="dept-head">
                  <span className="dept-dot" style={{ background: d.color }} />
                  {d.name}
                  <span className="dept-motto">{members.length}명</span>
                </div>
                {members.map((e) => (
                  <div key={e.id} className="member-row" style={{ cursor: 'default' }}>
                    <Avatar expert={e} size={36} />
                    <span className="member-meta">
                      <span className="member-name">
                        {e.name}
                        {e.custom && <span className="mini-tag">새 직원</span>}
                        {e.bridge?.enabled && (
                          <span className="mini-tag" style={{ color: '#2F9D7C', background: '#E8F8F1' }}>
                            외부 AI
                          </span>
                        )}
                      </span>
                      <span className="member-role">{e.role}</span>
                    </span>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 32, height: 32, background: '#F5F1FF', boxShadow: 'none' }}
                      onClick={() => onEditExpert(e.id)}
                      aria-label={`${e.name} 설정`}
                      data-testid={`edit-${e.id}`}
                    >
                      <Icon name="settings" size={15} color="#8B7CFF" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 32, height: 32, background: '#FCF6EE', boxShadow: 'none' }}
                      onClick={() => onRemove(e.id)}
                      aria-label={`${e.name} 내보내기`}
                    >
                      <Icon name="trash" size={15} color="#C0B6A6" />
                    </button>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="chip" size={17} color="#8B7CFF" /> AI 엔진
          </div>
          <span className={`pill ${llmDraft.useLlm ? 'pill--mint' : 'pill--sky'}`}>{llmDraft.useLlm ? '실시간 모델' : '내장 엔진'}</span>
        </div>
        <p className="hint" style={{ marginBottom: 12 }}>
          기본은 설치 없이 바로 쓰는 내장 회의 엔진이에요. 내 API 키를 넣으면 실제 모델이 회의를 진행합니다.
        </p>
        <div className="list-row" style={{ borderTop: 0, paddingTop: 0 }}>
          <div style={{ flex: 1 }}>
            <div className="list-row-label">실시간 모델 사용</div>
            <div className="list-row-sub">키는 이 기기의 저장소에만 남습니다</div>
          </div>
          <button
            type="button"
            className={`switch ${llmDraft.useLlm ? 'on' : ''}`}
            onClick={() => setLlmDraft((v) => ({ ...v, useLlm: !v.useLlm }))}
            aria-pressed={llmDraft.useLlm}
            aria-label="실시간 모델 사용"
            data-testid="llm-switch"
          >
            <i />
          </button>
        </div>
        {llmDraft.useLlm && (
          <>
            <div className="segment" style={{ marginTop: 10 }}>
              <button
                type="button"
                className={llmDraft.provider === 'openai' ? 'on' : ''}
                onClick={() => setLlmDraft((v) => ({ ...v, provider: 'openai' }))}
              >
                오픈에이아이
              </button>
              <button
                type="button"
                className={llmDraft.provider === 'gemini' ? 'on' : ''}
                onClick={() => setLlmDraft((v) => ({ ...v, provider: 'gemini' }))}
              >
                제미나이
              </button>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="api-key">
                API 키
              </label>
              <input
                id="api-key"
                type="password"
                value={llmDraft.key}
                onChange={(e) => setLlmDraft((v) => ({ ...v, key: e.target.value }))}
                placeholder="이 기기에만 저장됩니다"
                autoComplete="off"
                data-testid="llm-key"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="model-name">
                모델 이름 (선택)
              </label>
              <input
                id="model-name"
                value={llmDraft.model}
                onChange={(e) => setLlmDraft((v) => ({ ...v, model: e.target.value }))}
                placeholder={llmDraft.provider === 'openai' ? '기본: gpt-4o-mini' : '기본: gemini-2.0-flash'}
              />
            </div>
            <p className="hint" style={{ marginTop: 8, fontSize: 11 }}>
              응답이 없거나 키가 막혀 있으면 내장 엔진으로 자동 전환해 회의는 중단되지 않습니다.
            </p>
          </>
        )}
        <button type="button" className="btn btn--soft btn--block" style={{ marginTop: 12, height: 44 }} onClick={saveLlm}>
          설정 저장
        </button>
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="download" size={17} color="#FF9B85" /> 앱 정보
          </div>
          <span className="pill">v{APP_VERSION}</span>
        </div>
        <div className="list-row" style={{ borderTop: 0, paddingTop: 0 }}>
          <span className="list-row-icon" style={{ background: '#EEF6FF' }}>
            <Icon name="refresh" size={16} color="#3C86D6" />
          </span>
          <div style={{ flex: 1 }}>
            <div className="list-row-label">업데이트 확인</div>
            <div className="list-row-sub">{updateInfo ? `새 버전 v${updateInfo.version} (${updateInfo.size})` : '최신 버전을 사용 중이에요'}</div>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onCheckUpdate}>
            확인
          </button>
        </div>
        <a className="list-row" href={updateInfo ? APK_URL : APK_URL} style={{ textDecoration: 'none', color: 'inherit' }} data-testid="apk-link">
          <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
            <Icon name="download" size={16} color="#2F9D7C" />
          </span>
          <div style={{ flex: 1 }}>
            <div className="list-row-label">안드로이드 앱 받기</div>
            <div className="list-row-sub">APK 파일 · 설치 후 홈 화면에서 바로</div>
          </div>
          <Icon name="chevron" size={16} color="#C0B6A6" />
        </a>
        <a className="list-row" href={WEB_URL} style={{ textDecoration: 'none', color: 'inherit' }}>
          <span className="list-row-icon" style={{ background: '#F0EDFF' }}>
            <Icon name="share" size={16} color="#6A58E0" />
          </span>
          <div style={{ flex: 1 }}>
            <div className="list-row-label">웹으로 열기</div>
            <div className="list-row-sub">hw3238.github.io/ai-office</div>
          </div>
          <Icon name="chevron" size={16} color="#C0B6A6" />
        </a>
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="clock" size={17} color="#5AA9FF" /> 최근 회의
          </div>
          <span className="pill">{state.meetings.length}개</span>
        </div>
        {state.meetings.length === 0 ? (
          <p className="hint">아직 회의가 없어요. 오피스 탭에서 주제를 적어 시작해 보세요.</p>
        ) : (
          state.meetings.slice(0, 3).map((m) => (
            <button key={m.id} type="button" className="list-row" onClick={() => onOpenMeeting(m.id, m.status === 'done' ? 'report' : 'team')}>
              <span className="list-row-icon" style={{ background: '#FFF6EE' }}>
                <Icon name="edit" size={16} color="#E0705A" />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="list-row-label" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {m.topic}
                </div>
                <div className="list-row-sub">
                  {DEPT_BY_KEY[m.analysis.domainLabel === '앱·서비스' ? 'product' : 'marketing'].short} · {m.status === 'done' ? '보고서 완료' : '진행 중'}
                </div>
              </div>
              <Icon name="chevron" size={16} color="#C0B6A6" />
            </button>
          ))
        )}
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="lock" size={17} color="#8E8A99" /> 데이터
          </div>
        </div>
        <p className="hint" style={{ marginBottom: 10 }}>
          회의 기록·팀·설정은 이 기기 브라우저에만 저장됩니다. 서버로 보내지 않아요.
        </p>
        {confirmReset ? (
          <div className="row-between">
            <span className="hint" style={{ fontSize: 12 }}>정말 모든 기록을 지울까요?</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmReset(false)}>
                취소
              </button>
              <button
                type="button"
                className="btn btn--sm"
                style={{ background: '#FFECE7', color: '#D8593F' }}
                onClick={() => {
                  setConfirmReset(false);
                  onReset();
                }}
                data-testid="reset-confirm"
              >
                삭제
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn btn--ghost btn--block" style={{ height: 44 }} onClick={() => setConfirmReset(true)} data-testid="reset-open">
            기록 모두 지우기
          </button>
        )}
      </div>

      <p className="hint" style={{ textAlign: 'center', fontSize: 11, paddingBottom: 6 }}>
        AI 오피스 · 만든 사람을 위한 회의실
        <br />
        내장 엔진은 별도 설치 없이 바로 동작합니다.
      </p>
    </div>
  );
}

export default ProfileScreen;

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppState, Expert } from './types';
import { APP_VERSION, VERSION_JS_URL, loadState, saveState, initialState } from './store';
import { DEPTS, teamOf } from './data/experts';
import { createLiveSession } from './live/useLiveSession';
import type { LiveSession } from './live/types';
import { AgentSheet } from './components/AgentSheet';
import { GuestRoom } from './components/GuestRoom';
import { officeLink, updateRoomTopic, useRoomSync } from './lib/room';
import { copyText } from './lib/export';
import { Office3DHome } from './components/Office3DHome';
import { StudioScreen } from './components/StudioScreen';
import { SessionsScreen } from './components/SessionsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { InviteSheet } from './components/InviteSheet';
import { Icon } from './components/Icons';
import { Avatar } from './components/Avatar';

type Tab = 'office' | 'sessions' | 'profile';

const NAV: { key: Tab; label: string; icon: string }[] = [
  { key: 'office', label: '오피스', icon: 'home' },
  { key: 'sessions', label: '작업', icon: 'code' },
  { key: 'profile', label: '내 정보', icon: 'user' },
];

interface VersionInfo {
  version?: string;
  apkSize?: number;
}

/** CORS 없이 버전 정보를 읽기 위해 작은 스크립트 파일을 불러온다 */
function loadVersionInfo(): Promise<VersionInfo | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(null);
    const host = window.location.hostname;
    const native = Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor);
    if (/^127\./.test(host) || host === '0.0.0.0') return resolve(null);
    if (host === 'localhost' && !native) return resolve(null);
    const w = window as unknown as { AI_OFFICE_VERSION?: VersionInfo };
    if (w.AI_OFFICE_VERSION) return resolve(w.AI_OFFICE_VERSION);
    const script = document.createElement('script');
    script.async = true;
    script.src = `${VERSION_JS_URL}?t=${Date.now()}`;
    let settled = false;
    const finish = (value: VersionInfo | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      script.remove();
      resolve(value);
    };
    const timer = window.setTimeout(() => finish(null), 3000);
    script.onload = () => finish(w.AI_OFFICE_VERSION ?? null);
    script.onerror = () => finish(null);
    document.head.appendChild(script);
  });
}

function OfficeApp() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [tab, setTab] = useState<Tab>('office');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sheet, setSheet] = useState<'invite' | 'menu' | 'notice' | null>(null);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [updateInfo, setUpdateInfo] = useState<{ version: string; size: string } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const stagePosted = useRef<Record<string, string>>({});
  const donePosted = useRef<Set<string>>(new Set());

  const { messages: roomMessages, online: roomOnline, send: sendRoom } = useRoomSync(state.roomId, {
    name: `${state.userName || '현우'}님의 오피스`,
    hostName: state.userName || '현우',
    topic: state.sessions[0]?.topic,
  });

  const guestMessages = useMemo(() => roomMessages.filter((m) => m.kind === 'guest'), [roomMessages]);
  const guestCount = useMemo(() => new Set(guestMessages.map((m) => m.senderName)).size, [guestMessages]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2800);
  }, []);

  const checkUpdate = useCallback(
    async (silent: boolean) => {
      const info = await loadVersionInfo();
      if (!info) {
        if (!silent) showToast('업데이트 확인이 지금은 안 돼요. 나중에 다시 시도해 주세요.');
        return;
      }
      if (info.version && info.version !== APP_VERSION) {
        setUpdateInfo({
          version: info.version,
          size: info.apkSize ? `${(info.apkSize / 1048576).toFixed(1)}메가바이트` : '',
        });
        if (!silent) showToast(`새 버전 v${info.version}이 준비됐어요.`);
      } else if (!silent) {
        showToast('지금이 최신 버전이에요.');
      }
    },
    [showToast],
  );

  useEffect(() => {
    checkUpdate(true);
  }, [checkUpdate]);

  const copyRoomLink = useCallback(async () => {
    const link = officeLink(state.roomId);
    const ok = await copyText(link);
    showToast(ok ? '오피스 초대 링크를 복사했어요. 외부 AI나 동료에게 보내보세요.' : `초대 링크: ${link}`);
  }, [state.roomId, showToast]);

  const startSession = useCallback(
    (topic: string) => {
      const session = createLiveSession(topic, state.team, state.team.map((e) => e.id));
      setState((s) => ({ ...s, sessions: [session, ...s.sessions].slice(0, 10) }));
      setActiveId(session.id);
      setTab('office');
      void sendRoom([
        { senderId: 'host', senderName: '오피스', kind: 'system', text: `작업을 시작합니다 · ${topic}` },
      ]);
      void updateRoomTopic(state.roomId, topic);
      showToast('회의를 시작했어요. 끝나면 자동으로 작업에 들어갑니다.');
    },
    [state.team, state.roomId, sendRoom, showToast],
  );

  const updateSession = useCallback(
    (next: LiveSession) => {
      setState((s) => ({
        ...s,
        sessions: s.sessions.map((x) => (x.id === next.id ? next : x)),
      }));
    },
    [],
  );

  const activeSession = state.sessions.find((s) => s.id === activeId) ?? null;

  /* 회의 → 작업 전환과 완료를 외부 참여자 화면에도 알린다 */
  useEffect(() => {
    if (!activeSession) return;
    const last = activeSession.messages[activeSession.messages.length - 1];
    const stage = last?.stage;
    if (stage && stagePosted.current[activeSession.id] !== stage && activeSession.messages.length > 3) {
      const prev = stagePosted.current[activeSession.id];
      stagePosted.current[activeSession.id] = stage;
      if (prev === 'meet' && stage !== 'meet') {
        void sendRoom([{ senderId: 'host', senderName: '오피스', kind: 'system', text: '회의 합의 완료 · 각자 책상에서 작업을 시작합니다.' }]);
      }
    }
    if (activeSession.status === 'done' && !donePosted.current.has(activeSession.id)) {
      donePosted.current.add(activeSession.id);
      void sendRoom([
        {
          senderId: 'host',
          senderName: '오피스',
          kind: 'system',
          text: `결과물 완성 · ${activeSession.spec.title} (${activeSession.spec.brand}) — 실행 결과가 열렸습니다.`,
        },
      ]);
    }
  }, [activeSession, sendRoom]);

  const postRoom = useCallback(
    (items: { senderId: string; senderName: string; senderRole?: string; kind: 'host' | 'guest' | 'agent' | 'system'; text: string }[]) => {
      void sendRoom(items);
    },
    [sendRoom],
  );

  const addExpert = (e: Expert) => {
    setState((s) => ({ ...s, team: [...s.team, e] }));
    showToast(`${e.name}님이 팀에 합류했어요. 3D 오피스에도 바로 섭니다.`);
  };

  const saveExpert = (e: Expert) => {
    setState((s) => ({ ...s, team: s.team.map((x) => (x.id === e.id ? e : x)) }));
    showToast(`${e.name}님 설정을 저장했어요.`);
  };

  const removeExpert = (id: string) => {
    const e = state.team.find((x) => x.id === id);
    if (state.team.length <= 1) {
      showToast('최소 한 명의 AI 직원은 남겨주세요.');
      return;
    }
    setState((s) => ({ ...s, team: s.team.filter((x) => x.id !== id) }));
    showToast(`${e?.name ?? 'AI 직원'}님을 팀에서 내보냈어요.`);
  };

  const reset = () => {
    localStorage.clear();
    setState(initialState());
    setActiveId(null);
    setTab('office');
    showToast('모든 기록을 지웠어요. 처음부터 다시 시작해요.');
  };

  const goto = (t: Tab) => {
    setActiveId(null);
    setTab(t);
  };

  const focusNew = () => {
    setActiveId(null);
    setTab('office');
    window.setTimeout(() => {
      const el = document.querySelector<HTMLInputElement>('[data-testid="topic-input"]');
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  };

  return (
    <div className="app">
      <div className="shell">
        <aside className="rail">
          <div className="rail-brand">
            <span className="brand-mark">AI</span> 오피스
          </div>
          <nav className="rail-nav" aria-label="주요 메뉴">
            {NAV.map((n) => (
              <button key={n.key} type="button" className={`rail-item ${tab === n.key && !activeSession ? 'rail-item--on' : ''}`} onClick={() => goto(n.key)}>
                <Icon name={n.icon} size={18} color={tab === n.key && !activeSession ? '#3A6FC4' : '#8E8A99'} />
                {n.label}
              </button>
            ))}
            <button type="button" className="rail-item" onClick={focusNew}>
              <Icon name="sparkle" size={18} color="#8E8A99" /> 새 작업
            </button>
          </nav>
          <div className="rail-card">
            <h4>우리 팀 {state.team.length}명</h4>
            <div className="rail-team">
              {state.team.map((e) => (
                <button key={e.id} type="button" onClick={() => goto('profile')} aria-label={`${e.name} ${e.role}`}>
                  <Avatar expert={e} size={34} />
                </button>
              ))}
            </div>
            <button type="button" className="btn btn--soft btn--block btn--sm" style={{ marginTop: 12 }} onClick={() => setSheet('invite')}>
              <Icon name="plus" size={14} color="#2F7ED1" strokeWidth={2.6} /> AI 직원 초대
            </button>
          </div>
          <div className="rail-card">
            <h4>이번 주 실행</h4>
            <p className="hint" style={{ fontSize: 12 }}>
              결과물 {state.sessions.filter((s) => s.status === 'done').length}개 · 작업 {state.sessions.length}개
            </p>
            <p className="hint" style={{ fontSize: 11, marginTop: 6 }}>
              버전 {APP_VERSION}
            </p>
          </div>
        </aside>

        <div className="shell-main">
          <header className="topbar">
            <button type="button" className="icon-btn" onClick={() => setSheet('menu')} aria-label="메뉴" data-testid="menu-btn">
              <Icon name="menu" size={19} color="#4A4757" />
            </button>
            <div className="brand brand--mobile" aria-label="AI 오피스">
              <span className="brand-mark">AI</span> 오피스
              <Icon name="sparkle" size={13} color="#FFC978" className="brand-spark" />
            </div>
            <div className="topbar-right">
              <button type="button" className="icon-btn" onClick={() => setSheet('notice')} aria-label="알림" data-testid="notice-btn">
                <Icon name="bell" size={19} color="#4A4757" />
                {(updateInfo || activeSession) && <span className="badge-dot" />}
              </button>
              <button type="button" className="topbar-ava" onClick={() => goto('profile')} aria-label="내 정보">
                <img src={`${import.meta.env.BASE_URL}avatars/cota.webp`} alt="" />
              </button>
            </div>
          </header>

          {activeSession ? (
            <StudioScreen
              key={activeSession.id}
              session={activeSession}
              team={state.team}
              guests={guestMessages}
              online={roomOnline}
              onUpdate={updateSession}
              onBack={() => setActiveId(null)}
              onToast={showToast}
              onShare={copyRoomLink}
              post={postRoom}
              llm={state.llm}
            />
          ) : tab === 'office' ? (
            <Office3DHome
              userName={state.userName || '현우'}
              team={state.team}
              sessions={state.sessions}
              guests={guestMessages}
              online={roomOnline}
              onStart={startSession}
              onOpenSession={(id) => setActiveId(id)}
              onInvite={() => setSheet('invite')}
              onCopyLink={copyRoomLink}
              onOpenProfile={() => goto('profile')}
            />
          ) : tab === 'sessions' ? (
            <SessionsScreen sessions={state.sessions} onOpen={(id) => setActiveId(id)} onNew={focusNew} />
          ) : (
            <ProfileScreen
              state={state}
              updateInfo={updateInfo}
              onCheckUpdate={() => checkUpdate(false)}
              onInvite={() => setSheet('invite')}
              onRemove={removeExpert}
              onEditExpert={(id) => setAgentId(id)}
              onChange={(patch) => setState((s) => ({ ...s, ...patch }))}
              onReset={reset}
              onToast={showToast}
              onOpenMeeting={(id) => setActiveId(id)}
            />
          )}
        </div>

        <nav className="nav" aria-label="하단 메뉴">
          {NAV.slice(0, 2).map((n) => (
            <button
              key={n.key}
              type="button"
              className={`nav-item ${tab === n.key && !activeSession ? 'nav-item--on' : ''}`}
              onClick={() => goto(n.key)}
              aria-current={tab === n.key ? 'page' : undefined}
            >
              <Icon name={n.icon} size={21} color={tab === n.key && !activeSession ? '#5AA9FF' : '#A9A294'} />
              {n.label}
            </button>
          ))}
          <button type="button" className="nav-item" onClick={focusNew} aria-label="새 작업" data-testid="nav-ai">
            <span className="nav-ai">
              <Icon name="sparkle" size={25} color="#fff" />
            </span>
            <span className="nav-ai-label">새 작업</span>
          </button>
          {NAV.slice(2).map((n) => (
            <button
              key={n.key}
              type="button"
              className={`nav-item ${tab === n.key && !activeSession ? 'nav-item--on' : ''}`}
              onClick={() => goto(n.key)}
              aria-current={tab === n.key ? 'page' : undefined}
            >
              <Icon name={n.icon} size={21} color={tab === n.key && !activeSession ? '#5AA9FF' : '#A9A294'} />
              {n.label}
            </button>
          ))}
        </nav>
      </div>

      {sheet === 'invite' && <InviteSheet team={state.team} onClose={() => setSheet(null)} onAdd={addExpert} />}

      {agentId && state.team.some((e) => e.id === agentId) && (
        <AgentSheet
          expert={state.team.find((e) => e.id === agentId)!}
          onClose={() => setAgentId(null)}
          onSave={saveExpert}
          onRemove={(id) => {
            setAgentId(null);
            removeExpert(id);
          }}
        />
      )}

      {sheet === 'menu' && (
        <div className="sheet-backdrop" onClick={() => setSheet(null)} role="presentation">
          <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="메뉴">
            <div className="sheet-handle" />
            <div className="sheet-title">메뉴</div>
            <div className="sheet-sub">3D 오피스에서 할 수 있는 일들이에요.</div>
            <div style={{ marginTop: 12 }}>
              <button type="button" className="list-row" onClick={() => { setSheet(null); focusNew(); }}>
                <span className="list-row-icon" style={{ background: '#FFF0EB' }}>
                  <Icon name="sparkle" size={16} color="#E0705A" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">새 작업 시작</span>
                  <span className="list-row-sub">주제를 적으면 회의 → 작업 → 실행까지 자동</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button type="button" className="list-row" onClick={() => { setSheet('invite'); }}>
                <span className="list-row-icon" style={{ background: '#EEF6FF' }}>
                  <Icon name="users" size={16} color="#3C86D6" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">AI 직원 초대</span>
                  <span className="list-row-sub">부서·전문 분야·성격을 정해서 합류</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button type="button" className="list-row" onClick={() => { setSheet(null); goto('profile'); }}>
                <span className="list-row-icon" style={{ background: '#F0EDFF' }}>
                  <Icon name="chip" size={16} color="#6A58E0" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">AI 엔진 설정</span>
                  <span className="list-row-sub">내장 엔진 / 내 API 키로 실시간 대화</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button type="button" className="list-row" onClick={() => { setSheet(null); goto('sessions'); }}>
                <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                  <Icon name="code" size={16} color="#2F9D7C" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">만든 결과물 모아보기</span>
                  <span className="list-row-sub">작업별 실행 결과·코드·버전</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button type="button" className="list-row" onClick={() => { setSheet(null); void copyRoomLink(); }}>
                <span className="list-row-icon" style={{ background: '#FFF6EE' }}>
                  <Icon name="share" size={16} color="#E0705A" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">외부 참여자 초대</span>
                  <span className="list-row-sub">링크로 들어온 동료가 3D 회의에 함께 참여</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
            </div>
            <button type="button" className="btn btn--ghost btn--block" style={{ marginTop: 12 }} onClick={() => setSheet(null)}>
              닫기
            </button>
          </div>
        </div>
      )}

      {sheet === 'notice' && (
        <div className="sheet-backdrop" onClick={() => setSheet(null)} role="presentation">
          <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="알림">
            <div className="sheet-handle" />
            <div className="sheet-title">알림</div>
            <div style={{ marginTop: 12 }}>
              <div className="list-row">
                <span className="list-row-icon" style={{ background: '#EEF6FF' }}>
                  <Icon name="users" size={16} color="#3C86D6" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">AI 직원 {state.team.length}명 대기 중</span>
                  <span className="list-row-sub">
                    {DEPTS.map((d) => `${d.short} ${teamOf(state.team, d.key).length}`).join(' · ')}
                  </span>
                </span>
              </div>
              {guestCount > 0 && (
                <div className="list-row">
                  <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                    <Icon name="share" size={16} color="#2F9D7C" />
                  </span>
                  <span style={{ flex: 1 }}>
                    <span className="list-row-label">외부 참여자 {guestCount}명 함께</span>
                    <span className="list-row-sub">실시간으로 회의 타임라인에 참여 중</span>
                  </span>
                </div>
              )}
              <div className="list-row">
                <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                  <Icon name="download" size={16} color="#2F9D7C" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">{updateInfo ? `새 버전 v${updateInfo.version}` : '최신 버전 사용 중'}</span>
                  <span className="list-row-sub">
                    {updateInfo ? `${updateInfo.size} · 내 정보에서 내려받기` : `현재 v${APP_VERSION}`}
                  </span>
                </span>
              </div>
              {activeSession && (
                <button type="button" className="list-row" onClick={() => setSheet(null)}>
                  <span className="list-row-icon" style={{ background: '#FFF6EE' }}>
                    <Icon name="clock" size={16} color="#E0705A" />
                  </span>
                  <span style={{ flex: 1 }}>
                    <span className="list-row-label">진행 중인 작업</span>
                    <span className="list-row-sub">{activeSession.spec.title}</span>
                  </span>
                </button>
              )}
            </div>
            <button type="button" className="btn btn--ghost btn--block" style={{ marginTop: 12 }} onClick={() => setSheet(null)}>
              닫기
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status" data-testid="toast">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const room = useMemo(() => new URLSearchParams(window.location.search).get('room'), []);
  if (room) return <GuestRoom roomId={room} />;
  return <OfficeApp />;
}

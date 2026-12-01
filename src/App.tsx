import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { AppState, Expert } from './types';
import { APP_VERSION, VERSION_JS_URL, loadState, saveState, initialState } from './store';
import { DEPTS, teamOf } from './data/experts';
import { createLiveSession, useLiveSession } from './live/useLiveSession';
import { isStatusQuestion, startsNewTask } from './live/answer';
import { beatsFromPlan, patchSpec, planMeeting } from './live/llm-live';
import { makeRoster } from './live/director';
import { buildApp } from './live/builder';
import { fileNameOf } from './live/classify';
import { downloadFile } from './lib/export';
import type { LiveSession } from './live/types';
import type { GuestPerson } from './diorama/scene';
import { ClayFace } from './diorama/Clay';
import { AgentSheet } from './components/AgentSheet';
import { AgentDirectSheet } from './components/AgentDirectSheet';
import { GuestRoom } from './components/GuestRoom';
import { officeLink, updateRoomTopic, useRoomSync } from './lib/room';
import { copyText } from './lib/export';
import { OfficeHome } from './components/OfficeHome';
import { ChatScreen } from './components/ChatScreen';
import { ResultsScreen, ResultView } from './components/ResultsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { InviteSheet } from './components/InviteSheet';
import { Icon } from './components/Icons';

type Tab = 'map' | 'chat' | 'results' | 'profile';

const NAV: { key: Tab; label: string; icon: string; short: string }[] = [
  { key: 'map', label: '오피스 맵', icon: 'home', short: '오피스' },
  { key: 'chat', label: '실시간 대화', icon: 'users', short: '대화' },
  { key: 'results', label: '실행 결과', icon: 'code', short: '결과' },
  { key: 'profile', label: '내 정보', icon: 'user', short: '내 정보' },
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
  const [tab, setTab] = useState<Tab>('map');
  const [activeId, setActiveId] = useState<string | null>(() => {
    const running = loadState().sessions.find((s) => s.status === 'running');
    return running?.id ?? null;
  });
  const [resultId, setResultId] = useState<string | null>(null);
  const [preview, setPreview] = useState<LiveSession | null>(null);
  const [sheet, setSheet] = useState<'invite' | 'menu' | 'notice' | null>(null);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [updateInfo, setUpdateInfo] = useState<{ version: string; size: string } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const stagePosted = useRef<Record<string, string>>({});
  const donePosted = useRef<Set<string>>(new Set());
  const pendingSend = useRef<{ text: string; to?: string } | null>(null);
  const plannedLlm = useRef<Set<string>>(new Set());

  const { messages: roomMessages, online: roomOnline, send: sendRoom } = useRoomSync(state.roomId, {
    name: `${state.userName || '현우'}님의 오피스`,
    hostName: state.userName || '현우',
    topic: state.sessions[0]?.topic,
  });

  const guestMessages = useMemo(() => roomMessages.filter((m) => m.kind === 'guest'), [roomMessages]);
  const guests = useMemo<GuestPerson[]>(() => {
    const out: GuestPerson[] = [];
    const add = (name: string, role: string) => {
      if (!name || out.some((g) => g.name === name)) return;
      out.push({ name, role });
    };
    for (const m of roomMessages) {
      if (m.kind === 'guest') add(m.senderName, m.senderRole || '외부 참여자');
      else if (m.kind === 'system' && m.text.includes('입장했습니다')) {
        const hit = m.text.match(/^(.+?)(?:\((.+?)\))?님이 회의실에 입장했습니다/);
        if (hit) add(hit[1], hit[2] || '외부 참여자');
      }
    }
    return out;
  }, [roomMessages]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3000);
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
    void checkUpdate(true);
  }, [checkUpdate]);

  const updateSession = useCallback((next: LiveSession) => {
    setState((s) => ({ ...s, sessions: s.sessions.map((x) => (x.id === next.id ? next : x)) }));
  }, []);

  const activeSession = state.sessions.find((s) => s.id === activeId) ?? null;
  const resultSession = state.sessions.find((s) => s.id === resultId) ?? null;

  const postRoom = useCallback(
    (items: { senderId: string; senderName: string; senderRole?: string; kind: 'host' | 'guest' | 'agent' | 'system'; text: string }[]) => {
      void sendRoom(items);
    },
    [sendRoom],
  );

  const { send, finishNow, resume } = useLiveSession(activeSession, {
    team: state.team,
    onChange: updateSession,
    post: postRoom,
    guests: guestMessages,
    online: roomOnline,
    llm: state.llm,
  });

  /* 실시간 모델을 켜 두면 회의 대본을 모델이 이어받는다 */
  useEffect(() => {
    const s = activeSession;
    if (!s || !state.llm.useLlm || !state.llm.key.trim() || s.engine === 'llm' || plannedLlm.current.has(s.id)) return;
    plannedLlm.current.add(s.id);
    planMeeting(s.topic, s.analysis, s.spec, state.team, {
      provider: state.llm.provider,
      key: state.llm.key,
      model: state.llm.model,
    }).then((plan) => {
      if (!plan) return;
      const cur = state.sessions.find((x) => x.id === s.id);
      if (!cur || cur.engine === 'llm') return;
      const nextSpec = Object.keys(plan.spec).length ? patchSpec(cur.spec, plan.spec) : cur.spec;
      const beats = beatsFromPlan(plan, makeRoster(state.team, cur.participants), cur.beats);
      updateSession({
        ...cur,
        beats,
        spec: nextSpec,
        engine: 'llm',
        messages: [
          ...cur.messages,
          { id: `sys-llm-${Date.now()}`, actor: 'system', name: '오피스', kind: 'system', text: '실시간 모델이 회의를 이어받았습니다.', at: Date.now(), stage: 'meet' },
        ],
      });
      showToast('실시간 모델이 회의를 진행합니다.');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSession?.id, state.llm.useLlm]);

  const startSession = useCallback(
    (topic: string, ask = false, to?: string) => {
      const session = createLiveSession(topic, state.team, state.team.map((e) => e.id), { ask, to });
      setState((s) => ({ ...s, sessions: [session, ...s.sessions].slice(0, 12) }));
      setActiveId(session.id);
      if (ask) return session;
      void sendRoom([{ senderId: 'host', senderName: '오피스', kind: 'system', text: `작업을 시작합니다 · ${topic}` }]);
      void updateRoomTopic(state.roomId, topic);
      showToast('직원들이 대회의실로 모입니다. 결과물은 대화 흐름 속 카드로 전달돼요.');
      return session;
    },
    [state.team, state.roomId, sendRoom, showToast],
  );

  /* 새 세션을 만든 직후의 직통 지시는 세션이 화면에 올라온 뒤에 보낸다 */
  useEffect(() => {
    if (!activeSession) return;
    const pending = pendingSend.current;
    if (!pending) return;
    pendingSend.current = null;
    send(pending.text, 'you', undefined, pending.to);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSession?.id]);

  const handleSend = useCallback(
    (text: string, to?: string) => {
      const clean = text.trim();
      if (!clean) return;
      const ask = isStatusQuestion(clean);
      const fresh =
        activeSession &&
        activeSession.status !== 'running' &&
        !activeSession.askOnly &&
        startsNewTask(clean);
      if (activeSession && !fresh && !(activeSession.askOnly && !ask)) {
        send(clean, 'you', undefined, to);
        return;
      }
      if (to && ask) {
        /* 상태 질문은 그 직원이 바로 답한다 */
        startSession(clean, true, to);
        return;
      }
      if (to) pendingSend.current = { text: clean, to };
      startSession(clean, ask);
    },
    [activeSession, send, startSession],
  );

  const handleDirect = useCallback(
    (text: string, to: string) => {
      const expert = state.team.find((e) => e.id === to);
      handleSend(text, to);
      showToast(`${expert?.name ?? '직원'}님에게 직통 지시를 보냈어요.`);
    },
    [handleSend, showToast, state.team],
  );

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

  const copyRoomLink = useCallback(async () => {
    const link = officeLink(state.roomId);
    const ok = await copyText(link);
    showToast(ok ? '오피스 초대 링크를 복사했어요. 외부 AI나 동료에게 보내보세요.' : `초대 링크: ${link}`);
  }, [state.roomId, showToast]);

  const openAgent = useCallback(
    (id: string) => {
      if (id.startsWith('guest:')) {
        setTab('chat');
        showToast('외부 참여자와는 실시간 대화에서 이야기할 수 있어요.');
        return;
      }
      setAgentId(id);
    },
    [showToast],
  );

  const openResults = useCallback(
    (id?: string | null) => {
      const target = id ?? activeSession?.id ?? null;
      setResultId(target);
      setTab('results');
    },
    [activeSession],
  );

  const addExpert = (e: Expert) => {
    setState((s) => ({ ...s, team: [...s.team, e] }));
    showToast(`${e.name}님이 팀에 합류했어요. 디오라마 오피스에도 바로 섭니다.`);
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
    setResultId(null);
    setTab('map');
    showToast('모든 기록을 지웠어요. 처음부터 다시 시작해요.');
  };

  const goto = (t: Tab) => {
    setTab(t);
    if (t === 'results') setResultId(null);
  };

  const focusNew = () => {
    setActiveId(null);
    setResultId(null);
    setTab('map');
    window.setTimeout(() => {
      const el = document.querySelector<HTMLInputElement>('[data-testid="live-input"]');
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 140);
  };

  const activeExpert = agentId ? state.team.find((e) => e.id === agentId) ?? null : null;

  return (
    <div className="app">
      <div className="shell">
        <aside className="rail">
          <div className="rail-brand">
            <span className="brand-mark">AI</span> 오피스
          </div>
          <nav className="rail-nav" aria-label="주요 메뉴">
            {NAV.map((n) => (
              <button key={n.key} type="button" className={`rail-item ${tab === n.key ? 'rail-item--on' : ''}`} onClick={() => goto(n.key)}>
                <Icon name={n.icon} size={18} color={tab === n.key ? '#3A6FC4' : '#8E8A99'} />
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
                <button key={e.id} type="button" onClick={() => openAgent(e.id)} aria-label={`${e.name} ${e.role}`} title={`${e.name} · ${e.role}`}>
                  <ClayFace name={e.name} color={e.color} size={32} id={e.id} />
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
              <span className={`topbar-conn ${roomOnline ? 'topbar-conn--on' : ''}`}>
                <i /> {roomOnline ? '현재 연결됨' : '이 기기에서 진행'}
              </span>
              <button type="button" className="icon-btn" onClick={() => setSheet('notice')} aria-label="알림" data-testid="notice-btn">
                <Icon name="bell" size={19} color="#4A4757" />
                {(updateInfo || activeSession) && <span className="badge-dot" />}
              </button>
              <button type="button" className="topbar-ava" onClick={() => goto('profile')} aria-label="내 정보">
                <span className="topbar-ava-letter">{(state.userName || '나').slice(0, 1)}</span>
              </button>
            </div>
          </header>

          {tab === 'map' && (
            <OfficeHome
              userName={state.userName || '현우'}
              team={state.team}
              guests={guests}
              online={roomOnline}
              session={activeSession}
              sessions={state.sessions}
              chatter={state.chatter}
              onToggleChatter={() => {
                setState((s) => ({ ...s, chatter: !s.chatter }));
                showToast(state.chatter ? '수다모드를 껐어요. 조용히 대기합니다.' : '수다모드를 켰어요. 직원들이 라운지에서 이야기합니다.');
              }}
              onSend={handleSend}
              onOpenAgent={openAgent}
              onOpenChat={() => setTab('chat')}
              onOpenResults={() => openResults()}
              onOpenSession={(id) => openResults(id)}
              onInvite={() => setSheet('invite')}
              onCopyLink={copyRoomLink}
              onToast={showToast}
              onExpandArtifact={() => setPreview(activeSession)}
              onSkip={() => {
                finishNow();
                showToast('남은 단계를 한 번에 마무리했어요.');
              }}
            />
          )}

          {tab === 'chat' && (
            <ChatScreen
              session={activeSession}
              team={state.team}
              guests={guests}
              online={roomOnline}
              onSend={handleSend}
              onOpenAgent={openAgent}
              onOpenMap={() => setTab('map')}
              onOpenResults={() => openResults()}
              onExpandArtifact={() => setPreview(activeSession)}
              onToast={showToast}
              onSkip={() => {
                finishNow();
                showToast('남은 단계를 한 번에 마무리했어요.');
              }}
              onCopyLink={copyRoomLink}
            />
          )}

          {tab === 'results' &&
            (resultSession ? (
              <ResultView
                session={resultSession}
                team={state.team}
                onBack={() => setResultId(null)}
                onOpenChat={() => {
                  setActiveId(resultSession.id);
                  setTab('chat');
                }}
                onToast={showToast}
              />
            ) : (
              <ResultsScreen sessions={state.sessions} onOpen={(id) => openResults(id)} onOpenMap={() => setTab('map')} />
            ))}

          {tab === 'profile' && (
            <ProfileScreen
              state={state}
              updateInfo={updateInfo}
              onCheckUpdate={() => void checkUpdate(false)}
              onInvite={() => setSheet('invite')}
              onRemove={removeExpert}
              onEditExpert={(id) => setEditId(id)}
              onChange={(patch) => setState((s) => ({ ...s, ...patch }))}
              onReset={reset}
              onToast={showToast}
              onOpenMeeting={(id) => openResults(id)}
            />
          )}
        </div>

        <nav className="nav" aria-label="하단 메뉴">
          {NAV.map((n) => (
            <button
              key={n.key}
              type="button"
              className={`nav-item ${tab === n.key ? 'nav-item--on' : ''}`}
              onClick={() => goto(n.key)}
              aria-current={tab === n.key ? 'page' : undefined}
              data-testid={`nav-${n.key}`}
            >
              <Icon name={n.icon} size={21} color={tab === n.key ? '#5AA9FF' : '#A9A294'} />
              {n.short}
            </button>
          ))}
        </nav>
      </div>

      {activeSession?.status === 'paused' && tab !== 'profile' && (
        <button
          type="button"
          className="resume-fab"
          onClick={() => {
            resume();
            showToast('이어서 진행합니다.');
          }}
          data-testid="live-resume"
        >
          <Icon name="play" size={13} color="#fff" /> 회의 이어서
        </button>
      )}

      {sheet === 'invite' && <InviteSheet team={state.team} onClose={() => setSheet(null)} onAdd={addExpert} />}

      {activeExpert && (
        <AgentDirectSheet
          expert={activeExpert}
          session={activeSession}
          team={state.team}
          onSend={handleDirect}
          onClose={() => setAgentId(null)}
          onOpenChat={() => setTab('chat')}
          onEdit={(id) => setEditId(id)}
        />
      )}

      {editId && state.team.some((e) => e.id === editId) && (
        <AgentSheet
          expert={state.team.find((e) => e.id === editId)!}
          onClose={() => setEditId(null)}
          onSave={saveExpert}
          onRemove={(id) => {
            setEditId(null);
            removeExpert(id);
          }}
        />
      )}

      {sheet === 'menu' && (
        <div className="sheet-backdrop" onClick={() => setSheet(null)} role="presentation">
          <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="메뉴">
            <div className="sheet-handle" />
            <div className="sheet-title">메뉴</div>
            <div className="sheet-sub">디오라마 오피스에서 할 수 있는 일들이에요.</div>
            <div style={{ marginTop: 12 }}>
              <button type="button" className="list-row" onClick={() => { setSheet(null); focusNew(); }}>
                <span className="list-row-icon" style={{ background: '#FFF0EB' }}>
                  <Icon name="sparkle" size={16} color="#E0705A" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">새 작업 시작</span>
                  <span className="list-row-sub">말을 걸면 회의 → 작업 → 실행까지 자동</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button type="button" className="list-row" onClick={() => setSheet('invite')}>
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
              <button type="button" className="list-row" onClick={() => { setSheet(null); goto('results'); }}>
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
                  <span className="list-row-sub">링크로 들어온 동료가 디오라마 회의에 함께 참여</span>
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
                  <span className="list-row-sub">{DEPTS.map((d) => `${d.short} ${teamOf(state.team, d.key).length}`).join(' · ')}</span>
                </span>
              </div>
              {guests.length > 0 && (
                <div className="list-row">
                  <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                    <Icon name="share" size={16} color="#2F9D7C" />
                  </span>
                  <span style={{ flex: 1 }}>
                    <span className="list-row-label">외부 참여자 {guests.length}명 함께</span>
                    <span className="list-row-sub">디오라마 오피스에도 함께 서 있어요</span>
                  </span>
                </div>
              )}
              <div className="list-row">
                <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                  <Icon name="download" size={16} color="#2F9D7C" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">{updateInfo ? `새 버전 v${updateInfo.version}` : '최신 버전 사용 중'}</span>
                  <span className="list-row-sub">{updateInfo ? `${updateInfo.size} · 내 정보에서 내려받기` : `현재 v${APP_VERSION}`}</span>
                </span>
              </div>
              {activeSession && (
                <button type="button" className="list-row" onClick={() => { setSheet(null); setTab('chat'); }}>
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

      {preview &&
        createPortal(
          <div className="preview-full" data-testid="artifact-full">
            <div className="preview-full-head">
              <b>
                {preview.spec.brand} · {preview.spec.title}
              </b>
              <div>
                <button
                  type="button"
                  className="icon-btn icon-btn--sm"
                  onClick={() => {
                    downloadFile(fileNameOf(preview.spec), buildApp(preview.spec), 'text/html;charset=utf-8');
                    showToast('결과물 HTML을 내려받았어요.');
                  }}
                  aria-label="HTML 내려받기"
                >
                  <Icon name="download" size={15} color="#4A4757" />
                </button>
                <button type="button" className="icon-btn icon-btn--sm" onClick={() => setPreview(null)} aria-label="닫기" data-testid="artifact-full-close">
                  <Icon name="close" size={16} color="#4A4757" />
                </button>
              </div>
            </div>
            <iframe
              title="결과물 크게 보기"
              className="artifact-frame artifact-frame--full"
              sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock"
              srcDoc={buildApp(preview.spec)}
              key={`full-${preview.versions.length}-${preview.runs}`}
            />
          </div>,
          document.body,
        )}
    </div>
  );
}

export default function App() {
  const room = useMemo(() => new URLSearchParams(window.location.search).get('room'), []);
  if (room) return <GuestRoom roomId={room} />;
  return <OfficeApp />;
}

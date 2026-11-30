import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppState, Expert, Meeting } from './types';
import { APP_VERSION, VERSION_JS_URL, loadState, saveState, initialState } from './store';
import { DEPTS, teamOf } from './data/experts';
import { createMeeting, reviseMeeting } from './engine/meeting';
import { createMeetingWithLLM } from './engine/llm';
import { collectBridgeTurns, externalExperts, mergeBridgeTurns } from './lib/bridge';
import { AgentSheet } from './components/AgentSheet';
import { GuestRoom } from './components/GuestRoom';
import { meetingToRoomMessages, officeLink, updateRoomTopic, useRoomSync } from './lib/room';
import { copyText } from './lib/export';
import { OfficeScreen } from './components/OfficeScreen';
import { NewMeetingScreen } from './components/NewMeetingScreen';
import { MeetingScreen } from './components/MeetingScreen';
import { MeetingsScreen, ReportsScreen } from './components/ListsScreens';
import { ProfileScreen } from './components/ProfileScreen';
import { InviteSheet } from './components/InviteSheet';
import { Icon } from './components/Icons';
import { Avatar } from './components/Avatar';

type Tab = 'office' | 'meetings' | 'new' | 'reports' | 'profile';

const NAV: { key: Tab; label: string; icon: string }[] = [
  { key: 'office', label: '오피스', icon: 'home' },
  { key: 'meetings', label: '회의', icon: 'calendar' },
  { key: 'new', label: '새 회의', icon: 'sparkle' },
  { key: 'reports', label: '보고서', icon: 'chart' },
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
  const [openTab, setOpenTab] = useState<'team' | 'joint' | 'report'>('joint');
  const [sheet, setSheet] = useState<'invite' | 'menu' | 'notice' | null>(null);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [busy, setBusy] = useState(false);
  const [updateInfo, setUpdateInfo] = useState<{ version: string; size: string } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const postedMeetings = useRef<Set<string>>(new Set());

  const { messages: roomMessages, online: roomOnline, send: sendRoom } = useRoomSync(state.roomId, {
    name: `${state.userName || '현우'}님의 오피스`,
    hostName: state.userName || '현우',
    topic: state.meetings[0]?.topic,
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

  const startMeeting = async (topic: string, participants: string[]) => {
    setBusy(true);
    const ids = participants.length ? participants : state.team.map((e) => e.id);
    let meeting: Meeting;
    try {
      if (state.llm.useLlm && state.llm.key.trim()) {
        try {
          meeting = await createMeetingWithLLM(topic, state.team, {
            provider: state.llm.provider,
            key: state.llm.key.trim(),
            model: state.llm.model.trim(),
          });
          showToast('실시간 모델이 회의를 진행했어요.');
        } catch {
          meeting = createMeeting(topic, state.team, ids);
          showToast('실시간 모델 응답이 없어 내장 엔진으로 이어갑니다.');
        }
      } else {
        meeting = createMeeting(topic, state.team, ids);
      }
      const externals = externalExperts(state.team, meeting.participants);
      if (externals.length) {
        meeting = {
          ...meeting,
          bridgeStatus: Object.fromEntries(externals.map((e) => [e.id, 'pending' as const])),
        };
      }
      setState((s) => ({ ...s, meetings: [meeting, ...s.meetings] }));
      setActiveId(meeting.id);
      setOpenTab('team');
      setTab('office');
      void sendRoom([
        {
          senderId: 'host',
          senderName: '오피스',
          kind: 'system',
          text: `회의를 시작합니다 · ${meeting.topic}`,
        },
      ]);
      void updateRoomTopic(state.roomId, meeting.topic);

      if (externals.length) {
        const meetingId = meeting.id;
        const names = externals.map((e) => e.name).join(', ');
        collectBridgeTurns(meeting, state.team)
          .then((result) => {
            setState((s) => ({
              ...s,
              meetings: s.meetings.map((m) => (m.id === meetingId ? mergeBridgeTurns(m, result) : m)),
            }));
            const failed = externals.filter((e) => result.status[e.id] === 'fail');
            const ok = externals.filter((e) => result.status[e.id] === 'ok');
            if (ok.length) showToast(`${ok.map((e) => e.name).join(', ')}님이 외부 AI로 회의에 참여했어요.`);
            else if (failed.length) showToast(`${names} 외부 연결에 실패해 내장 발언으로 진행했어요.`);
          })
          .catch(() => {
            setState((s) => ({
              ...s,
              meetings: s.meetings.map((m) =>
                m.id === meetingId
                  ? { ...m, bridgeStatus: Object.fromEntries(externals.map((e) => [e.id, 'fail' as const])) }
                  : m,
              ),
            }));
            showToast(`${names} 외부 연결에 실패해 내장 발언으로 진행했어요.`);
          });
      }
    } finally {
      setBusy(false);
    }
  };

  const updateMeeting = useCallback(
    (m: Meeting) => {
      const prev = state.meetings.find((x) => x.id === m.id);
      if (prev && prev.status !== 'done' && m.status === 'done' && !postedMeetings.current.has(m.id)) {
        postedMeetings.current.add(m.id);
        const transcript = meetingToRoomMessages(m, (id) => state.team.find((e) => e.id === id)?.name ?? 'AI 직원');
        void sendRoom(transcript);
      }
      setState((s) => ({ ...s, meetings: s.meetings.map((x) => (x.id === m.id ? m : x)) }));
    },
    [state.meetings, state.team, sendRoom],
  );

  const activeMeeting = state.meetings.find((m) => m.id === activeId) ?? null;

  const revise = (text: string) => {
    if (!activeMeeting) return;
    const next = reviseMeeting(activeMeeting, text, state.team);
    updateMeeting(next);
  };

  const toggleCheck = (id: string) => {
    if (!activeMeeting) return;
    updateMeeting({
      ...activeMeeting,
      report: {
        ...activeMeeting.report,
        checklist: activeMeeting.report.checklist.map((c) => (c.id === id ? { ...c, done: !c.done } : c)),
      },
    });
  };

  const addExpert = (e: Expert) => {
    setState((s) => ({ ...s, team: [...s.team, e] }));
    showToast(`${e.name}님이 팀에 합류했어요.`);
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

  const openMeeting = (id: string, t: 'team' | 'joint' | 'report' = 'joint') => {
    setActiveId(id);
    setOpenTab(t);
    setTab('office');
  };

  const goto = (t: Tab) => {
    setActiveId(null);
    setTab(t);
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
              <button key={n.key} type="button" className={`rail-item ${tab === n.key && !activeMeeting ? 'rail-item--on' : ''}`} onClick={() => goto(n.key)}>
                <Icon name={n.icon} size={18} color={tab === n.key && !activeMeeting ? '#3A6FC4' : '#8E8A99'} />
                {n.key === 'new' ? '새 회의 열기' : n.label}
              </button>
            ))}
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
              보고서 {state.meetings.filter((m) => m.status === 'done').length}개 · 팀 회의{' '}
              {state.meetings.length}개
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
                {(updateInfo || activeMeeting) && <span className="badge-dot" />}
              </button>
              <button type="button" className="topbar-ava" onClick={() => goto('profile')} aria-label="내 정보">
                <img src={`${import.meta.env.BASE_URL}avatars/cota.webp`} alt="" />
              </button>
            </div>
          </header>

          {activeMeeting ? (
            <MeetingScreen
              key={activeMeeting.id}
              meeting={activeMeeting}
              team={state.team}
              initialTab={openTab}
              onBack={() => setActiveId(null)}
              onUpdate={updateMeeting}
              onRevise={revise}
              onToggleCheck={toggleCheck}
              onToast={showToast}
              guests={guestMessages}
              onApplyGuest={(text) => revise(text)}
              onCopyLink={copyRoomLink}
              online={roomOnline}
            />
          ) : tab === 'office' ? (
            <OfficeScreen
              userName={state.userName || '현우'}
              team={state.team}
              meetings={state.meetings}
              onStart={(t) => startMeeting(t, state.team.map((e) => e.id))}
              onOpenMeeting={openMeeting}
              onInvite={() => setSheet('invite')}
              onOpenProfile={() => goto('profile')}
              onCopyLink={copyRoomLink}
              guestCount={guestCount}
              guests={guestMessages}
              online={roomOnline}
            />
          ) : tab === 'new' ? (
            <NewMeetingScreen team={state.team} busy={busy} onCreate={startMeeting} />
          ) : tab === 'meetings' ? (
            <MeetingsScreen meetings={state.meetings} team={state.team} onOpen={openMeeting} onNew={() => goto('new')} />
          ) : tab === 'reports' ? (
            <ReportsScreen meetings={state.meetings} team={state.team} onOpen={openMeeting} onNew={() => goto('new')} />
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
              onOpenMeeting={(id, t) => openMeeting(id, t ?? 'joint')}
            />
          )}
        </div>

        <nav className="nav" aria-label="하단 메뉴">
          {NAV.slice(0, 2).map((n) => (
            <button
              key={n.key}
              type="button"
              className={`nav-item ${tab === n.key && !activeMeeting ? 'nav-item--on' : ''}`}
              onClick={() => goto(n.key)}
              aria-current={tab === n.key ? 'page' : undefined}
            >
              <Icon name={n.icon} size={21} color={tab === n.key && !activeMeeting ? '#5AA9FF' : '#A9A294'} />
              {n.label}
            </button>
          ))}
          <button type="button" className="nav-item" onClick={() => goto('new')} aria-label="새 회의 열기" data-testid="nav-ai">
            <span className="nav-ai">
              <Icon name="sparkle" size={25} color="#fff" />
            </span>
            <span className="nav-ai-label">AI</span>
          </button>
          {NAV.slice(3).map((n) => (
            <button
              key={n.key}
              type="button"
              className={`nav-item ${tab === n.key && !activeMeeting ? 'nav-item--on' : ''}`}
              onClick={() => goto(n.key)}
              aria-current={tab === n.key ? 'page' : undefined}
            >
              <Icon name={n.icon} size={21} color={tab === n.key && !activeMeeting ? '#5AA9FF' : '#A9A294'} />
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
            <div className="sheet-sub">회의실에서 할 수 있는 일들이에요.</div>
            <div style={{ marginTop: 12 }}>
              <button type="button" className="list-row" onClick={() => { setSheet(null); goto('new'); }}>
                <span className="list-row-icon" style={{ background: '#FFF0EB' }}>
                  <Icon name="sparkle" size={16} color="#E0705A" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">새 회의 열기</span>
                  <span className="list-row-sub">주제를 적으면 팀이 모입니다</span>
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
                  <span className="list-row-sub">내장 엔진 / 내 API 키로 실시간 회의</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button
                type="button"
                className="list-row"
                onClick={() => {
                  setSheet(null);
                  goto('profile');
                  showToast('팀 구성에서 직원별 설정을 열 수 있어요.');
                }}
              >
                <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                  <Icon name="share" size={16} color="#2F9D7C" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">외부 AI 연결</span>
                  <span className="list-row-sub">하크 같은 외부 AI를 회의실 멤버로 연결</span>
                </span>
                <Icon name="chevron" size={16} color="#C0B6A6" />
              </button>
              <button type="button" className="list-row" onClick={() => { setSheet(null); goto('reports'); }}>
                <span className="list-row-icon" style={{ background: '#E8F8F1' }}>
                  <Icon name="chart" size={16} color="#2F9D7C" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">실행 보고서 모아보기</span>
                  <span className="list-row-sub">회의 결과와 체크리스트 진행률</span>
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
                  <Icon name="sparkle" size={16} color="#3C86D6" />
                </span>
                <span style={{ flex: 1 }}>
                  <span className="list-row-label">AI 직원 {state.team.length}명이 대기 중</span>
                  <span className="list-row-sub">
                    {DEPTS.map((d) => `${d.short} ${teamOf(state.team, d.key).length}`).join(' · ')}
                  </span>
                </span>
              </div>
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
              {activeMeeting && (
                <button type="button" className="list-row" onClick={() => setSheet(null)}>
                  <span className="list-row-icon" style={{ background: '#FFF6EE' }}>
                    <Icon name="clock" size={16} color="#E0705A" />
                  </span>
                  <span style={{ flex: 1 }}>
                    <span className="list-row-label">진행 중인 회의</span>
                    <span className="list-row-sub">{activeMeeting.topic}</span>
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

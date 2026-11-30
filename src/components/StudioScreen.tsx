import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Expert } from '../types';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { formatTime, downloadFile } from '../lib/export';
import { OfficeWorld } from '../office3d/OfficeWorld';
import { buildApp } from '../live/builder';
import { fileNameOf, KIND_LABEL } from '../live/classify';
import { buildDoc, featureName } from '../live/doc';
import { useLiveSession } from '../live/useLiveSession';
import { beatsFromPlan, patchSpec, planMeeting, type LlmCfg } from '../live/llm-live';
import { makeRoster } from '../live/director';
import { PALETTES, type LiveSession } from '../live/types';
import type { RoomMessage } from '../lib/room';

interface Props {
  session: LiveSession;
  team: Expert[];
  guests: RoomMessage[];
  online: boolean;
  onUpdate: (s: LiveSession) => void;
  onBack: () => void;
  onToast: (m: string) => void;
  onShare: () => void;
  post: (items: { senderId: string; senderName: string; senderRole?: string; kind: 'host' | 'guest' | 'agent' | 'system'; text: string }[]) => void;
  llm?: (LlmCfg & { useLlm: boolean }) | null;
}

const QUICK = ['버튼 색을 민트색으로 바꿔', '로그인 폼도 추가해', '가격 섹션은 빼줘', '글씨를 조금 크게', '지금 실행해 봐'];

function guestColor(name: string): string {
  const palette = ['#F5A97F', '#7BC5AE', '#8FA8F0', '#C79BE8', '#E8A0B8', '#E4C06A'];
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}

export function StudioScreen({ session, team, guests, online, onUpdate, onBack, onToast, onShare, post, llm }: Props) {
  const [ask, setAsk] = useState('');
  const [tab, setTab] = useState<'preview' | 'code' | 'doc'>('preview');
  const [expanded, setExpanded] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [camView, setCamView] = useState<'overview' | 'meeting' | 'desk'>('meeting');
  const threadRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<LiveSession>(session);
  sceneRef.current = session;
  const llmPlanned = useRef(false);
  const { send, finishNow, resume, resetPreview } = useLiveSession(session, { team, onChange: onUpdate, post, guests, online, llm });

  useEffect(() => {
    if (!llm?.useLlm || !llm.key.trim() || session.engine === 'llm' || llmPlanned.current) return;
    llmPlanned.current = true;
    planMeeting(session.topic, session.analysis, session.spec, team, { provider: llm.provider, key: llm.key, model: llm.model }).then((plan) => {
      if (!plan) return;
      const cur = sceneRef.current;
      if (cur.engine === 'llm') return;
      const nextSpec = Object.keys(plan.spec).length ? patchSpec(cur.spec, plan.spec) : cur.spec;
      const beats = beatsFromPlan(plan, makeRoster(team, cur.participants), cur.beats);
      onUpdate({
        ...cur,
        beats,
        spec: nextSpec,
        engine: 'llm',
        messages: [
          ...cur.messages,
          { id: `sys-llm-${Date.now()}`, actor: 'system', name: '오피스', kind: 'system', text: '실시간 모델이 회의를 이어받았습니다.', at: Date.now(), stage: 'meet' },
        ],
      });
      onToast('실시간 모델이 회의를 진행합니다.');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.id, llm?.useLlm]);

  const last = session.messages[session.messages.length - 1];
  const stage = last?.stage ?? 'meet';
  const done = session.status === 'done';
  const running = session.status === 'running';
  const speaker = !done && last && last.kind !== 'system' && last.kind !== 'user' ? last.actor : null;
  const nextBeat = running ? session.beats[session.cursor] : undefined;
  const nextName = nextBeat ? team.find((e) => e.id === nextBeat.actor)?.name : undefined;

  const participants = team.filter((e) => session.participants.includes(e.id));
  const guestNames = useMemo(() => {
    const names: { name: string; role: string }[] = [];
    for (const g of guests) {
      if (g.kind === 'system') continue;
      if (!names.some((n) => n.name === g.senderName)) names.push({ name: g.senderName, role: g.senderRole || '외부 참여자' });
    }
    return names;
  }, [guests]);

  const agents = useMemo(
    () => [
      ...participants.map((e) => ({ id: e.id, name: e.name, color: e.color })),
      ...guestNames.map((g) => ({ id: `guest:${g.name}`, name: g.name, color: guestColor(g.name), guest: true })),
    ],
    [participants.map((e) => e.id).join(','), guestNames.map((g) => g.name).join(',')],
  );

  const activity = useMemo(() => {
    const mode = done ? 'idle' : stage === 'meet' ? 'meet' : 'work';
    const out: Record<string, { mode: 'idle' | 'meet' | 'work'; chip?: string }> = {};
    for (const a of agents) {
      if (a.id.startsWith('guest:')) {
        out[a.id] = { mode: 'meet' };
        continue;
      }
      out[a.id] = { mode, chip: a.id === speaker && last?.chip ? last.chip : undefined };
    }
    return out;
  }, [agents.map((a) => a.id).join(','), stage, done, speaker, last?.chip]);

  const preset: 'overview' | 'meeting' | 'desk' = done ? 'overview' : stage === 'meet' ? 'meeting' : 'desk';

  useEffect(() => {
    setCamView(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.id, preset]);

  const html = useMemo(() => buildApp(session.spec), [session.spec]);
  const doc = useMemo(() => buildDoc(session), [session]);
  const version = session.versions.length;
  const previewReady = session.runs > 0;
  const palette = PALETTES[session.spec.palette];

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [session.messages.length, session.status]);

  const submit = (text?: string) => {
    const value = (text ?? ask).trim();
    if (!value) return;
    setAsk('');
    send(value);
    onToast('동료들이 바로 반영하고 다시 실행합니다.');
  };

  const downloadHtml = () => {
    downloadFile(fileNameOf(session.spec), html, 'text/html;charset=utf-8');
    onToast('결과물 HTML을 내려받았어요.');
  };

  const downloadDoc = () => {
    downloadFile(`${session.spec.brand}-기획메모.md`, doc, 'text/markdown;charset=utf-8');
    onToast('기획 메모를 내려받았어요.');
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(html);
      onToast('코드를 복사했어요.');
    } catch {
      onToast('복사가 막혀 있어요. 코드 탭에서 직접 선택해 주세요.');
    }
  };

  const frameProps = {
    title: '실행 결과 미리보기',
    sandbox: 'allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock',
    srcDoc: html,
    'data-testid': 'artifact-frame',
  } as const;

  return (
    <div className="main studio" data-testid="studio-screen">
      <div className="studio-head">
        <div className="back-row">
          <button type="button" className="icon-btn" onClick={onBack} aria-label="뒤로 가기" data-testid="studio-back">
            <Icon name="back" size={19} color="#4A4757" />
          </button>
          <span className={`pill ${done ? 'pill--done' : 'pill--sky'}`} data-testid="studio-status">
            {done ? '실행 완료' : stage === 'meet' ? '회의 중' : '작업 실행 중'}
          </span>
          <button type="button" className="icon-btn icon-btn--ghost" onClick={onShare} aria-label="오피스 초대 링크 복사" data-testid="studio-share">
            <Icon name="share" size={18} color="#4A4757" />
          </button>
        </div>
        <h1 className="studio-title" data-testid="studio-topic">
          {session.spec.title}
        </h1>
        <div className="meta-chips">
          <span className="pill pill--lav">{KIND_LABEL[session.spec.kind]}</span>
          <span className="pill">{session.analysis.audience.label}</span>
          <span className="pill" style={{ background: `${palette.primary}18`, color: palette.primary }}>
            {palette.name}
          </span>
          {session.engine === 'llm' && <span className="pill pill--mint">실시간 모델</span>}
          <span className="pill" data-testid="artifact-version">
            v{version}
          </span>
          {guestNames.length > 0 && (
            <span className="pill pill--peach" data-testid="studio-guests">
              <Icon name="users" size={11} color="currentColor" /> 외부 {guestNames.length}명 함께
            </span>
          )}
        </div>

        <div className="stage-bar studio-stage" data-testid="studio-stage">
          <span className={`stage-step ${stage === 'meet' && !done ? 'stage-step--on' : 'stage-step--done'}`}>
            <span className="stage-num">{stage !== 'meet' || done ? '✓' : '1'}</span> 회의
          </span>
          <span className={`stage-line ${stage !== 'meet' || done ? 'stage-line--done' : ''}`} />
          <span className={`stage-step ${stage !== 'meet' && !done ? 'stage-step--on' : done ? 'stage-step--done' : ''}`}>
            <span className="stage-num">{done ? '✓' : '2'}</span> 작업
          </span>
          <span className={`stage-line ${done ? 'stage-line--done' : ''}`} />
          <span className={`stage-step ${done ? 'stage-step--on' : ''}`}>
            <span className="stage-num">{done ? '✓' : '3'}</span> 실행 완료
          </span>
        </div>

        <div className="row-between studio-team">
          <div className="ava-stack">
            {participants.slice(0, 6).map((e) => (
              <Avatar key={e.id} expert={e} size={26} presence={speaker === e.id ? 'talk' : done ? 'done' : 'idle'} />
            ))}
            {guestNames.slice(0, 2).map((g) => (
              <span key={g.name} className="guest-mini" style={{ background: guestColor(g.name) }} title={`${g.name} · ${g.role}`}>
                {g.name.slice(0, 1)}
              </span>
            ))}
          </div>
          <span className={`pill ${online ? 'pill--mint' : 'pill--sky'}`} style={{ fontSize: 10.5 }}>
            {online ? '같은 방 실시간 연결' : '이 기기에서 진행'}
          </span>
          {!done && (
            <button type="button" className="team-toggle" onClick={() => { finishNow(); onToast('남은 단계를 한 번에 마무리했어요.'); }} data-testid="live-skip">
              <Icon name="play" size={12} color="#3C86D6" /> 빠르게 결과 보기
            </button>
          )}
        </div>
      </div>

      <div className="studio-world">
        <OfficeWorld
          agents={agents}
          activity={activity}
          speakerId={speaker}
          messages={session.messages.slice(-10).map((m) => ({ actor: m.actor, name: m.name, text: m.text, at: m.at, kind: m.kind, chip: m.chip }))}
          preset={camView}
          onPick={(id) => setFocus(id)}
          height={286}
          compact
        />
        <div className="studio-world-tag">
          <span className="live-dot" /> {done ? '작업 완료' : stage === 'meet' ? '회의실에서 논의 중' : '각자 책상에서 작업 중'}
        </div>
        {!done && stage !== 'meet' && (
          <button
            type="button"
            className="world-mini-cam"
            onClick={() => setCamView((v) => (v === 'overview' ? 'meeting' : v === 'meeting' ? 'desk' : 'overview'))}
            aria-label="시점 전환"
          >
            시점
          </button>
        )}
      </div>

      <div className="studio-composer">
        <div className="quick-chips">
          {QUICK.map((q) => (
            <button key={q} type="button" className="chip" onClick={() => submit(q)} data-testid="quick-chip">
              {q}
            </button>
          ))}
        </div>
        <div className="ask-row">
          <Icon name="edit" size={17} color="#B6B0A4" />
          <input
            value={ask}
            onChange={(e) => setAsk(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
            }}
            placeholder="고칠 점을 말해주세요 (예: 버튼 색 민트로, 로그인 폼 추가)"
            aria-label="수정 지시"
            data-testid="live-input"
          />
          <button type="button" className="ask-send" onClick={() => submit()} disabled={!ask.trim()} aria-label="지시 보내기" data-testid="live-send">
            <Icon name="send" size={16} color="#fff" />
          </button>
        </div>
        <p className="composer-hint">말하면 동료들이 다시 상의해서 코드와 미리보기를 바로 바꿉니다.</p>
      </div>


      {session.status === 'paused' && (
        <div className="card resume-card">
          <b>잠시 멈춰 있어요</b>
          <p className="hint">회의를 마저 진행하려면 이어서 눌러주세요.</p>
          <button type="button" className="btn btn--primary btn--sm" onClick={resume} data-testid="live-resume">
            이어서 진행
          </button>
        </div>
      )}

      <div className="studio-grid">
        <section className="card live-chat" aria-label="실시간 대화">
          <div className="sec">
            <div className="sec-title">
              <Icon name="users" size={16} color="#8B7CFF" /> 실시간 대화
            </div>
            <span className="pill pill--lav" style={{ fontSize: 10.5 }}>
              {session.messages.filter((m) => m.kind !== 'system').length}개
            </span>
          </div>
          <div className="live-thread" ref={threadRef} data-testid="live-thread">
            {session.messages.map((m) => {
              if (m.kind === 'system') {
                return (
                  <div key={m.id} className="live-system">
                    {m.text}
                  </div>
                );
              }
              const e = team.find((x) => x.id === m.actor);
              const guest = m.actor.startsWith('guest:');
              return (
                <div
                  key={m.id}
                  id={`msg-${m.id}`}
                  className={`live-msg ${m.kind === 'user' ? 'live-msg--me' : ''} ${guest ? 'live-msg--guest' : ''}`}
                  data-testid="live-msg"
                >
                  {!guest && e && <Avatar expert={e} size={30} presence={m.actor === speaker ? 'talk' : 'idle'} />}
                  {guest && <span className="guest-mini" style={{ background: guestColor(m.name) }}>{m.name.slice(0, 1)}</span>}
                  <div className="live-msg-body">
                    <div className="live-msg-name">
                      {m.name}
                      {m.kind === 'user' && <span className="msg-role">나</span>}
                      {guest && <span className="msg-role">외부 참여</span>}
                      {m.chip && <span className="live-chip">{m.chip}</span>}
                    </div>
                    <div className={`live-bubble ${m.kind === 'preview' || m.kind === 'final' ? 'live-bubble--hi' : ''}`}>{m.text}</div>
                  </div>
                  <span className="live-time">{formatTime(m.at)}</span>
                </div>
              );
            })}
            {running && nextBeat && (
              <div className="live-msg live-typing">
                {(() => {
                  const e = team.find((x) => x.id === nextBeat.actor);
                  return e ? <Avatar expert={e} size={30} presence="write" /> : <span className="guest-mini" />;
                })()}
                <div className="live-msg-body">
                  <div className="live-msg-name">{nextName ?? 'AI 직원'} <span className="msg-role">{nextBeat.stage === 'meet' ? '회의 중' : '작업 중'}</span></div>
                  <div className="typing"><i /><i /><i /></div>
                </div>
              </div>
            )}
          </div>
          {done && (
            <div className="chat-done">
              <b>끝까지 완주했어요</b>
              <span>회의 → 작업 → 실행 완료 · {session.versions.length}개 버전 · {session.runs}회 실행</span>
            </div>
          )}
        </section>

        <section className="card artifact" data-testid="artifact-panel">
          <div className="sec artifact-head">
            <div className="sec-title">
              <Icon name="sparkle" size={16} color="#FF9B85" /> 실행 결과
            </div>
            <span className="pill" style={{ fontSize: 10.5, background: `${palette.primary}18`, color: palette.primary }}>
              {palette.name} · v{version}
            </span>
          </div>

          <div className="artifact-tabs" role="tablist">
            {(['preview', 'code', 'doc'] as const).map((k) => (
              <button
                key={k}
                type="button"
                className={`atab ${tab === k ? 'atab--on' : ''}`}
                onClick={() => setTab(k)}
                role="tab"
                aria-selected={tab === k}
                data-testid={`artifact-tab-${k}`}
              >
                {k === 'preview' ? '미리보기' : k === 'code' ? '코드' : '기획 메모'}
              </button>
            ))}
            <div className="artifact-actions">
              <button type="button" className="icon-btn icon-btn--sm" onClick={() => { resetPreview(); onToast('다시 실행했어요.'); }} aria-label="다시 실행" data-testid="artifact-restart" title="다시 실행">
                <Icon name="refresh" size={15} color="#4A4757" />
              </button>
              <button type="button" className="icon-btn icon-btn--sm" onClick={downloadHtml} aria-label="HTML 내려받기" data-testid="artifact-download" title="HTML 내려받기">
                <Icon name="download" size={15} color="#4A4757" />
              </button>
              <button type="button" className="icon-btn icon-btn--sm" onClick={() => setExpanded(true)} aria-label="크게 보기" data-testid="artifact-expand" title="크게 보기">
                <Icon name="expand" size={15} color="#4A4757" />
              </button>
            </div>
          </div>

          {tab === 'preview' && (
            <div className="preview-wrap" data-testid="artifact-preview">
              {previewReady ? (
                <>
                  <div className="frame-bar">
                    <span />
                    <span />
                    <span />
                    <b>{fileNameOf(session.spec)}</b>
                    <i>{done ? '실행 중' : '라이브'}</i>
                  </div>
                  <iframe {...frameProps} key={`${version}-${session.runs}`} className="artifact-frame" loading="eager" />
                  <div className="frame-foot">
                    <span>샌드박스에서 실제로 실행 중 — 버튼을 눌러보세요</span>
                    <button type="button" className="chip" style={{ fontSize: 10.5, padding: '5px 9px' }} onClick={downloadHtml}>
                      HTML 내려받기
                    </button>
                  </div>
                </>
              ) : (
                <div className="build-skeleton" data-testid="artifact-building">
                  <div className="sk-line w70" />
                  <div className="sk-line w45" />
                  <div className="sk-grid">
                    <div />
                    <div />
                    <div />
                  </div>
                  <b>동료들이 화면을 만들고 있어요</b>
                  <span>{session.logs[session.logs.length - 1]?.label ?? '레이아웃 잡는 중'} · 곧 여기에서 실행됩니다</span>
                </div>
              )}
            </div>
          )}

          {tab === 'code' && (
            <div className="code-wrap">
              <div className="code-bar">
                <span>{fileNameOf(session.spec)} · {Math.round(html.length / 1024)}KB</span>
                <button type="button" className="chip" style={{ fontSize: 10.5, padding: '5px 9px' }} onClick={copyCode}>
                  코드 복사
                </button>
              </div>
              <pre className="code" data-testid="artifact-code">{html}</pre>
            </div>
          )}

          {tab === 'doc' && (
            <div className="doc-wrap">
              <div className="code-bar">
                <span>기획 메모 · 마크다운</span>
                <button type="button" className="chip" style={{ fontSize: 10.5, padding: '5px 9px' }} onClick={downloadDoc}>
                  메모 내려받기
                </button>
              </div>
              <pre className="doc" data-testid="artifact-doc">{doc}</pre>
            </div>
          )}
        </section>
      </div>

      {done && (
        <section className="card done-card" data-testid="done-report">
          <div className="sec">
            <div className="sec-title">
              <Icon name="check" size={16} color="#2F9D7C" /> 완료 보고
            </div>
            <span className="pill pill--mint">실행 완료</span>
          </div>
          <p className="done-lead">
            {KIND_LABEL[session.spec.kind]} <b>{session.spec.title}</b> 완성 — {session.spec.features.length}개 구성, {palette.name} 톤, {session.analysis.audience.label} 기준.
          </p>
          <ul className="done-list">
            {session.spec.features.slice(0, 8).map((f) => (
              <li key={f}>✓ {featureName(f)}</li>
            ))}
          </ul>
          <div className="done-actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={downloadHtml}>
              <Icon name="download" size={14} color="#fff" /> HTML 내려받기
            </button>
            <button type="button" className="btn btn--soft btn--sm" onClick={() => setTab('code')}>
              코드 보기
            </button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setExpanded(true)}>
              크게 실행
            </button>
          </div>
          <button type="button" className="logs-toggle" onClick={() => setShowLogs((v) => !v)} aria-expanded={showLogs}>
            작업 로그 {showLogs ? '접기' : '보기'} · {session.logs.length}개
          </button>
          {showLogs && (
            <ul className="logs">
              {session.logs.slice(-10).map((l) => (
                <li key={l.id}>
                  <span>{l.label}</span>
                  <b>{l.detail}</b>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {focus &&
        createPortal(
          (() => {
            const isGuest = focus.startsWith('guest:');
            const e = team.find((x) => x.id === focus);
            const name = isGuest ? focus.slice(6) : e?.name ?? 'AI 직원';
            const role = isGuest ? '외부 참여자' : e?.role ?? '';
            const last = [...session.messages].reverse().find((m) => m.actor === focus);
            return (
              <div className="agent-focus-backdrop" onClick={() => setFocus(null)} role="presentation">
                <div className="agent-focus card" onClick={(ev) => ev.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${name} 정보`} data-testid="agent-focus">
                  <div className="agent-focus-head">
                    {e ? <Avatar expert={e} size={46} presence="talk" /> : <span className="guest-mini" style={{ width: 46, height: 46, fontSize: 18, background: guestColor(name) }}>{name.slice(0, 1)}</span>}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <b>{name}</b>
                      <span>{role}</span>
                    </div>
                    <button type="button" className="icon-btn icon-btn--sm" onClick={() => setFocus(null)} aria-label="닫기">
                      <Icon name="close" size={16} color="#4A4757" />
                    </button>
                  </div>
                  <div className="agent-focus-status">
                    <span className={`pill ${done ? 'pill--done' : 'pill--sky'}`}>
                      {done ? '작업 완료' : stage === 'meet' ? '회의 중' : '작업 중'}
                    </span>
                    {activity[focus]?.chip && <span className="live-chip">{activity[focus]?.chip}</span>}
                  </div>
                  <p className="agent-focus-line">{last ? last.text : '아직 이 직원의 발언이 없어요.'}</p>
                  <div className="agent-focus-actions">
                    {last && (
                      <button
                        type="button"
                        className="btn btn--soft btn--sm"
                        onClick={() => {
                          setFocus(null);
                          window.setTimeout(() => document.getElementById(`msg-${last.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
                        }}
                      >
                        대화에서 보기
                      </button>
                    )}
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => setFocus(null)}>
                      닫기
                    </button>
                  </div>
                </div>
              </div>
            );
          })(),
          document.body,
        )}

      {expanded &&
        createPortal(
        <div className="preview-full" data-testid="artifact-full">
          <div className="preview-full-head">
            <b>{session.spec.brand} · {KIND_LABEL[session.spec.kind]}</b>
            <div>
              <button type="button" className="icon-btn icon-btn--sm" onClick={downloadHtml} aria-label="HTML 내려받기">
                <Icon name="download" size={15} color="#4A4757" />
              </button>
              <button type="button" className="icon-btn icon-btn--sm" onClick={() => setExpanded(false)} aria-label="닫기" data-testid="artifact-full-close">
                <Icon name="close" size={16} color="#4A4757" />
              </button>
            </div>
          </div>
          <iframe {...frameProps} key={`full-${version}-${session.runs}`} className="artifact-frame artifact-frame--full" />
        </div>,
        document.body,
      )}
    </div>
  );
}

export default StudioScreen;

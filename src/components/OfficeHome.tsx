import { useEffect, useMemo, useState } from 'react';
import type { Expert } from '../types';
import type { LiveSession } from '../live/types';
import { KIND_LABEL } from '../live/classify';
import { buildScene, officeStatus, phaseOfSession, type GuestPerson } from '../diorama/scene';
import { useRoaming } from '../diorama/useRoaming';
import { DioramaMap } from '../diorama/DioramaMap';
import { ClayFace } from '../diorama/Clay';
import { DEPT_BY_KEY, DEPTS, teamOf } from '../data/experts';
import { ArtifactCard } from './ArtifactCard';
import { Composer } from './Composer';
import { Icon } from './Icons';
import { formatTime } from '../lib/export';

interface Props {
  userName: string;
  team: Expert[];
  guests: GuestPerson[];
  online: boolean;
  session: LiveSession | null;
  sessions: LiveSession[];
  chatter: boolean;
  onToggleChatter: () => void;
  onSend: (text: string) => void;
  onOpenAgent: (id: string) => void;
  onOpenChat: () => void;
  onOpenResults: () => void;
  onOpenSession: (id: string) => void;
  onInvite: () => void;
  onCopyLink: () => void;
  onToast: (m: string) => void;
  onExpandArtifact: () => void;
  onSkip: () => void;
}

const TOPICS = [
  '2030 직장인 구독 앱 랜딩페이지 만들어줘',
  '이번 달 가계부 앱 만들어줘',
  '3분 안에 끝나는 기억력 미니게임 만들어줘',
  '동네 카페 예약 신청 폼 만들어줘',
];

const QUICK_TOPICS = ['구독 앱 랜딩페이지', '이번 달 가계부', '기억력 미니게임', '카페 예약 신청 폼'];

const QUICK_WHEN_WORKING = ['버튼 색을 민트색으로 바꿔', '로그인 폼도 추가해', '지금 몇 명이 일하고 있어?', '첫 화면 문구 더 짧게'];

export function OfficeHome({
  userName,
  team,
  guests,
  online,
  session,
  sessions,
  chatter,
  onToggleChatter,
  onSend,
  onOpenAgent,
  onOpenChat,
  onOpenResults,
  onOpenSession,
  onInvite,
  onCopyLink,
  onToast,
  onExpandArtifact,
  onSkip,
}: Props) {
  const [tick, setTick] = useState(0);
  const busy = session?.status === 'running';

  useEffect(() => {
    const t = window.setInterval(() => setTick((v) => v + 1), 900);
    return () => window.clearInterval(t);
  }, []);

  const roam = useRoaming({
    agents: [...team.map((e) => ({ id: e.id })), ...guests.map((g) => ({ id: `guest:${g.name}`, guest: true }))],
    enabled: chatter,
    busy,
  });

  const scene = useMemo(
    () => buildScene(session, team, guests, roam, Date.now()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [session, team, guests, roam, tick],
  );

  const visible = useMemo(() => {
    const withBubble = scene.filter((a) => a.bubble).sort((a, b) => (b.bubble?.at ?? 0) - (a.bubble?.at ?? 0));
    /* 회의·작업 중에는 진행 중인 말풍선 하나만, 수다 중에는 두 사람까지 */
    const max = session && session.status === 'running' ? 1 : 2;
    const keep = new Set(withBubble.slice(0, max).map((a) => a.id));
    return scene.map((a) => (keep.has(a.id) ? a : { ...a, bubble: undefined }));
  }, [scene, session]);

  const spots = useMemo(() => Object.fromEntries(scene.map((a) => [a.id, a.spot])), [scene]);
  const chipKeep = useMemo(() => {
    const ranked = [...visible]
      .filter((a) => a.chip)
      .sort((a, b) => Number(b.speaking) - Number(a.speaking) || Number(Boolean(b.bubble)) - Number(Boolean(a.bubble)));
    return new Set(ranked.slice(0, 2).map((a) => a.id));
  }, [visible]);
  const phase = phaseOfSession(session);
  const status = officeStatus(session, scene);
  const recent = sessions.filter((s) => !s.askOnly).sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3);
  const running = session?.status === 'running';

  return (
    <div className="main office-home" data-testid="office-screen">
      <section className={`status-bar status-bar--${status.tone}`} data-testid="office-status" data-tone={status.tone}>
        <span className="status-dot" />
        <b>{status.text}</b>
        <span className="pill status-count" data-testid="office-status-count">
          {status.count}
        </span>
      </section>

      <div className="home-grid">
        <section className="home-map">
          <div className="map-card">
            <DioramaMap
              agents={visible.map((a) => ({
                id: a.id,
                name: a.name,
                role: a.role,
                color: a.color,
                guest: a.guest,
                mood: a.mood,
                speaking: a.speaking,
                chip: chipKeep.has(a.id) ? a.chip : undefined,
                bubble: a.bubble,
              }))}
              spots={spots}
              phase={session ? phase : 'idle'}
              onPick={onOpenAgent}
            />
            <div className="chatter-row">
              <button
                type="button"
                className={`chatter-toggle ${chatter ? 'chatter-toggle--on' : ''}`}
                onClick={onToggleChatter}
                aria-pressed={chatter}
                data-testid="chatter-toggle"
              >
                <span className="chatter-dot" />
                {chatter ? '수다모드 ON' : '수다모드 OFF'}
              </button>
              <p className="chatter-hint" data-testid="chatter-hint">
                {chatter
                  ? '캐릭터를 누르면 프로필·현재 상태·1:1 직통 지시가 열립니다.'
                  : '꺼 두면 캐릭터들이 자리에서 조용히 대기합니다.'}
              </p>
            </div>
          </div>
          <div className="map-meta">
            <span className="map-meta-team">
              <Icon name="users" size={13} color="#9A8B76" />
              우리 팀 <b>{team.length}명</b>
              {guests.length > 0 && <> · 외부 {guests.length}명 함께</>}
            </span>
            <button type="button" className="map-meta-link" onClick={onCopyLink} data-testid="copy-room-link">
              <Icon name="share" size={12} color="#8E7C63" /> 초대 링크
            </button>
          </div>
          <p className="status-detail">{status.detail}</p>
        </section>

        <aside className="home-side">
          {session ? (
            <div className={`card office-now ${running ? 'office-now--live' : ''}`} data-testid="office-now">
              <div className="office-now-head">
                <span className="now-label">
                  <i className="live-dot" /> {running ? '지금 오피스' : '최근 작업'}
                </span>
                <span className={`pill ${running ? 'pill--sky' : 'pill--done'}`} data-testid="now-status">
                  {session.status === 'done' ? '실행 완료' : session.status === 'paused' ? '잠시 멈춤' : phase === 'meet' ? '회의 중' : '작업 중'}
                </span>
              </div>
              <h3 className="now-title" data-testid="now-title">
                {session.spec.title}
              </h3>
              <div className="now-meta">
                <span>{KIND_LABEL[session.spec.kind]}</span>
                <span>v{session.versions.length}</span>
                <span>실행 {session.runs}회</span>
              </div>

              <div className="now-chat" data-testid="now-chat">
                {session.messages
                  .filter((m) => m.kind !== 'system')
                  .slice(-3)
                  .map((m) => {
                    const e = team.find((x) => x.id === m.actor);
                    return (
                      <div key={m.id} className="now-line">
                        <ClayFace name={m.name} color={e?.color ?? '#F3C24B'} guest={m.actor.startsWith('guest:')} size={22} id={m.actor} />
                        <span>
                          <b>{m.name}</b> {m.text.length > 46 ? `${m.text.slice(0, 44)}…` : m.text}
                        </span>
                      </div>
                    );
                  })}
              </div>

              {session.runs > 0 && (
                <div className="now-artifact">
                  <ArtifactCard session={session} running={running} compact onExpand={onExpandArtifact} onToast={onToast} />
                </div>
              )}

              <div className="now-actions">
                <button type="button" className="btn btn--soft btn--sm" onClick={onOpenChat} data-testid="now-open-chat">
                  실시간 대화
                </button>
                <button type="button" className="btn btn--ghost btn--sm" onClick={onOpenResults} data-testid="now-open-result">
                  실행 결과
                </button>
                {running && (
                  <button type="button" className="btn btn--ghost btn--sm" onClick={onSkip} data-testid="live-skip">
                    빠르게 결과 보기
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="card office-empty" data-testid="office-empty">
              <div className="sec">
                <div className="sec-title">
                  <Icon name="sparkle" size={16} color="#E0A75C" /> {userName}님의 오피스
                </div>
                <span className="pill pill--mint">대기 중</span>
              </div>
              <p className="office-empty-lead">
                직원들이 디오라마 오피스에서 대기하고 있어요.
                <br />
                아래에 말을 걸면 대회의실로 모여 회의하고, 실제로 동작하는 결과물까지 만들어 냅니다.
              </p>
              {recent.length > 0 && (
                <div className="recent-mini">
                  {recent.map((s) => {
                    const p = s.versions[s.versions.length - 1];
                    return (
                      <button key={s.id} type="button" className="recent-row" onClick={() => onOpenSession(s.id)} data-testid="recent-row">
                        <span className="recent-dot" style={{ background: p.palette === 'mint' ? '#2FB894' : '#E8895B' }} />
                        <span className="recent-meta">
                          <b>{s.spec.title}</b>
                          <em>{KIND_LABEL[s.spec.kind]} · v{s.versions.length} · {formatTime(s.updatedAt)}</em>
                        </span>
                        <Icon name="chevron" size={14} color="#C0B6A6" />
                      </button>
                    );
                  })}
                </div>
              )}
              <button type="button" className="btn btn--ghost btn--block btn--sm" style={{ marginTop: 10 }} onClick={onOpenResults} data-testid="open-results">
                만든 결과물 모아보기
              </button>
            </div>
          )}

          <div className="card team-card">
            <div className="sec">
              <div className="sec-title">
                <Icon name="users" size={16} color="#8B7CFF" /> 우리 팀 {team.length}명
              </div>
              <button type="button" className="sec-more" onClick={onInvite} data-testid="invite-open">
                <Icon name="plus" size={12} color="#8E8A99" /> 초대
              </button>
            </div>
            <div className="team-grid">
              {team.map((e) => {
                const a = scene.find((x) => x.id === e.id);
                const mood = a?.mood ?? 'idle';
                return (
                  <button key={e.id} type="button" className="team-chip" onClick={() => onOpenAgent(e.id)} data-testid={`team-${e.id}`}>
                    <span className="team-chip-face" style={{ ['--c' as string]: e.color }}>
                      <ClayFace name={e.name} color={e.color} size={26} id={e.id} />
                    </span>
                    <span className="team-chip-meta">
                      <b>{e.name}</b>
                      <em data-mood={mood}>{mood === 'meet' ? '회의 중' : mood === 'work' ? '작업 중' : mood === 'review' ? '검증 중' : '대기 중'}</em>
                    </span>
                  </button>
                );
              })}
              {guests.map((g) => (
                <button key={g.name} type="button" className="team-chip team-chip--guest" onClick={() => onOpenAgent(`guest:${g.name}`)} data-testid="guest-member">
                  <span className="team-chip-face">
                    <ClayFace name={g.name} color="#F3C24B" guest size={26} id={`guest:${g.name}`} />
                  </span>
                  <span className="team-chip-meta">
                    <b>{g.name}</b>
                    <em>외부 참여</em>
                  </span>
                </button>
              ))}
            </div>
            <div className="team-depts">
              {DEPTS.map((d) => (
                <span key={d.key}>
                  <i style={{ background: d.color }} />
                  {d.short} {teamOf(team, d.key).length}
                </span>
              ))}
              <span className={`team-online ${online ? 'team-online--on' : ''}`}>
                {online ? '같은 방 실시간 연결' : '이 기기에서 진행'}
              </span>
            </div>
          </div>

          <div className="card quick-topics">
            <div className="sec">
              <div className="sec-title">
                <Icon name="coffee" size={16} color="#C58A4C" /> 이런 것부터 해볼까요?
              </div>
              <span className="pill">{DEPT_BY_KEY.product.short} 팀 추천</span>
            </div>
            <div className="chips">
              {QUICK_TOPICS.map((t) => (
                <button key={t} type="button" className="chip" onClick={() => onSend(`${t} 만들어줘`)} data-testid="topic-chip">
                  {t}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <Composer
        onSend={onSend}
        chips={session ? QUICK_WHEN_WORKING : TOPICS.slice(0, 2)}
        placeholder={session ? '고칠 점을 말해주세요 (예: 버튼 색 민트로, 로그인 폼 추가)' : '예: 2030 직장인 구독 앱 랜딩페이지 만들어줘'}
        hint="말을 걸면 회의 → 작업 → 실행까지 이어지고, 결과물은 대화 흐름 속 카드로 바로 전달됩니다."
      />
    </div>
  );
}

export default OfficeHome;

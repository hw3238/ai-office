import { useEffect, useMemo, useRef } from 'react';
import type { Expert } from '../types';
import type { LiveSession, Stage } from '../live/types';
import { ClayFace } from '../diorama/Clay';
import { ArtifactCard } from './ArtifactCard';
import { Icon } from './Icons';
import { formatTime } from '../lib/export';

interface Props {
  session: LiveSession;
  team: Expert[];
  running: boolean;
  compact?: boolean;
  autoScroll?: boolean;
  onExpandArtifact?: () => void;
  onToast?: (m: string) => void;
  limit?: number;
}

const STAGE_LABEL: Record<Stage, { icon: string; text: string }> = {
  meet: { icon: '🏛️', text: '대회의실 · 회의' },
  work: { icon: '🖥️', text: '작업석 · 실행' },
  review: { icon: '🔍', text: '작업석 · 검증' },
};

function colorOf(team: Expert[], id: string): string {
  return team.find((e) => e.id === id)?.color ?? '#8FA8F0';
}

export function LiveChat({ session, team, running, compact, autoScroll, onExpandArtifact, onToast, limit }: Props) {
  const threadRef = useRef<HTMLDivElement | null>(null);
  const messages = useMemo(() => (limit ? session.messages.slice(-limit) : session.messages), [session.messages, limit]);

  const artifactAt = useMemo(() => {
    if (session.runs === 0) return -1;
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      const k = messages[i].kind;
      if (k === 'preview' || k === 'final') return i;
    }
    return messages.length - 1;
  }, [messages, session.runs]);

  useEffect(() => {
    if (!autoScroll) return;
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [session.messages.length, session.status, session.runs, autoScroll]);

  const nextBeat = running ? session.beats[session.cursor] : undefined;
  const nextName = nextBeat ? team.find((e) => e.id === nextBeat.actor)?.name ?? 'AI 직원' : '';

  return (
    <div className={`chat-thread ${compact ? 'chat-thread--compact' : ''}`} ref={threadRef} data-testid="live-thread" aria-live="polite">
      {messages.map((m, i) => {
        const prev = messages[i - 1];
        const stageBreak = m.stage && m.kind !== 'system' && (!prev?.stage || prev.stage !== m.stage);
        const actor = team.find((x) => x.id === m.actor);
        const guest = m.actor.startsWith('guest:');
        return (
          <div key={m.id}>
            {stageBreak && m.stage && (
              <div className="chat-stage" data-testid="chat-stage">
                <span>
                  {STAGE_LABEL[m.stage].icon} {STAGE_LABEL[m.stage].text}
                </span>
              </div>
            )}
            {m.kind === 'system' ? (
              <div className="chat-system">{m.text}</div>
            ) : (
              <div className={`chat-msg ${m.kind === 'user' ? 'chat-msg--me' : ''} ${guest ? 'chat-msg--guest' : ''}`} data-testid="live-msg" id={`msg-${m.id}`}>
                <ClayFace name={m.name} color={guest ? '#F3C24B' : colorOf(team, m.actor)} guest={guest} size={28} id={actor?.id ?? m.actor} />
                <div className="chat-body">
                  <div className="chat-name">
                    {m.name}
                    {m.kind === 'user' && <span className="chat-role">나</span>}
                    {guest && <span className="chat-role">외부 참여</span>}
                    {m.to && <span className="chat-role chat-role--to">→ {m.to}</span>}
                    {m.chip && <span className="chat-chip">{m.chip}</span>}
                  </div>
                  <div className={`chat-bubble ${m.kind === 'preview' || m.kind === 'final' ? 'chat-bubble--hi' : ''}`}>{m.text}</div>
                </div>
                <span className="chat-time">{formatTime(m.at)}</span>
              </div>
            )}
            {artifactAt === i && (
              <div className="chat-artifact">
                <ArtifactCard session={session} running={running} onExpand={onExpandArtifact} onToast={onToast} />
              </div>
            )}
          </div>
        );
      })}

      {running && session.runs === 0 && session.logs.length > 0 && (
        <div className="chat-building" data-testid="chat-building">
          <Icon name="sparkle" size={13} color="#C9A36A" />
          {session.logs[session.logs.length - 1]?.label ?? '화면을 만들고 있어요'} · 곧 결과물 카드가 여기에 붙습니다
        </div>
      )}

      {running && nextBeat && (
        <div className="chat-msg chat-typing">
          <ClayFace name={nextName} color={colorOf(team, nextBeat.actor)} size={28} id={nextBeat.actor} />
          <div className="chat-body">
            <div className="chat-name">
              {nextName} <span className="chat-role">{nextBeat.stage === 'meet' ? '회의 중' : '작업 중'}</span>
            </div>
            <div className="typing">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LiveChat;

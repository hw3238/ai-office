import { useEffect, useRef, useState } from 'react';
import { routeBetween, spot, walkMs, ZONES, type Spot } from './layout';

export interface SceneViewAgent {
  id: string;
  name: string;
  role: string;
  color: string;
  guest?: boolean;
  mood: string;
  speaking?: boolean;
  chip?: string;
  bubble?: { text: string; at: number };
}

interface Props {
  agents: SceneViewAgent[];
  spots: Record<string, Spot>;
  phase: 'idle' | 'meet' | 'work' | 'review';
  height?: number;
  compact?: boolean;
  onPick?: (id: string) => void;
}

function Walker({
  agent,
  target,
  k,
  stack,
  onPick,
}: {
  agent: SceneViewAgent;
  target: Spot;
  k: number;
  stack: number;
  onPick?: (id: string) => void;
}) {
  const [pos, setPos] = useState({ x: target.x, y: target.y });
  const [step, setStep] = useState(0);
  const [walking, setWalking] = useState(false);
  const [face, setFace] = useState(1);
  const fromRef = useRef<Spot>(target);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (fromRef.current.id === target.id) {
      setPos({ x: target.x, y: target.y });
      return;
    }
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    const from = fromRef.current;
    const route = routeBetween(from, target);
    let prev: { x: number; y: number } = from;
    let elapsed = 0;
    route.forEach((p, i) => {
      const dur = walkMs(prev, p);
      elapsed += dur;
      const isLast = i === route.length - 1;
      const timer = window.setTimeout(() => {
        setFace(p.x >= prev.x ? 1 : -1);
        setStep(dur);
        setPos(p);
        if (isLast) {
          const done = window.setTimeout(() => setWalking(false), dur);
          timers.current.push(done);
        }
      }, elapsed - dur);
      timers.current.push(timer);
      prev = p;
    });
    fromRef.current = target;
    setWalking(true);
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [target.id]);

  const bubble = agent.bubble;
  const chip = agent.chip;
  const edge = pos.x > 74 ? 'clay--right' : pos.x < 26 ? 'clay--left' : '';
  const lift = stack > 0 ? -46 * stack : 0;

  return (
    <button
      type="button"
      className={`clay clay--${agent.mood} ${edge} ${walking ? 'clay--walking' : ''} ${agent.speaking ? 'clay--speaking' : ''} ${agent.guest ? 'clay--guest' : ''}`}
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        ['--c' as string]: agent.color,
        ['--k' as string]: k,
        ['--face' as string]: face,
        transitionDuration: `${step}ms`,
      }}
      data-testid={`agent-${agent.id}`}
      data-spot={target.id}
      data-mood={agent.mood}
      data-name={agent.name}
      aria-label={`${agent.name} — ${agent.role}`}
      onClick={() => onPick?.(agent.id)}
    >
      {bubble && (
        <span
          className={`clay-bubble ${agent.guest ? 'clay-bubble--guest' : ''}`}
          style={{ bottom: `calc(100% - 2px + ${lift}px)` }}
          data-testid={`bubble-${agent.id}`}
        >
          <b>{agent.name}</b>
          <span>{bubble.text.length > 30 ? `${bubble.text.slice(0, 28)}…` : bubble.text}</span>
        </span>
      )}
      {!bubble && chip && <span className="clay-chip">{chip}</span>}
      <span className="clay-halo" />
      <span className="clay-shadow" />
      <span className="clay-body">
        <span className="clay-gloss" />
        <span className="clay-eye clay-eye--l" />
        <span className="clay-eye clay-eye--r" />
        <span className="clay-blush clay-blush--l" />
        <span className="clay-blush clay-blush--r" />
        <span className="clay-mouth" />
        <span className="clay-arm clay-arm--l" />
        <span className="clay-arm clay-arm--r" />
        <span className="clay-prop">{agent.guest ? '✨' : propFor(agent.id)}</span>
      </span>
      <span className="clay-name">{agent.name}</span>
      {agent.speaking && <span className="clay-ring" />}
    </button>
  );
}

const PROP: Record<string, string> = { cota: '👑', hark: '🔍', ria: '✍️', theo: '📈', momo: '🎨', jun: '💻' };
function propFor(id: string): string {
  return PROP[id] ?? '🧩';
}

export function DioramaMap({ agents, spots, phase, height, compact, onPick }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth || 360;
      setK(Math.max(0.9, Math.min(1.8, w / 360)));
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const w = typeof window === 'undefined' ? null : (window as unknown as { __AI_OFFICE_SCENE__?: unknown });
    if (!w) return;
    w.__AI_OFFICE_SCENE__ = {
      phase,
      width: boxRef.current?.clientWidth ?? 0,
      agents: agents.map((a) => ({
        id: a.id,
        name: a.name,
        spot: spots[a.id]?.id,
        x: spots[a.id]?.x,
        y: spots[a.id]?.y,
        mood: a.mood,
        bubble: Boolean(a.bubble),
      })),
    };
  }, [agents.map((a) => `${a.id}:${spots[a.id]?.id}:${a.mood}:${a.bubble?.at ?? 0}`).join('|'), phase]);

  const activeZone = phase === 'meet' ? 'meeting' : phase === 'idle' ? null : 'desks';
  const stacks = new Map<string, number>();
  {
    const placed: { x: number; y: number }[] = [];
    for (const a of agents) {
      if (!a.bubble) continue;
      const p = spots[a.id];
      if (!p) continue;
      stacks.set(a.id, placed.filter((q) => Math.abs(q.x - p.x) < 24 && Math.abs(q.y - p.y) < 13).length);
      placed.push({ x: p.x, y: p.y });
    }
  }

  return (
    <div
      className={`dz ${compact ? 'dz--compact' : ''}`}
      data-testid="diorama"
      data-phase={phase}
      style={height ? { height } : undefined}
    >
      <div className="dz-frame" ref={boxRef}>
        <img className="dz-img" src={`${import.meta.env.BASE_URL}office-diorama.png`} alt="클레이 디오라마 오피스" draggable={false} />
        <div className="dz-floor" aria-hidden="true" />

        {ZONES.map((z) => (
          <div
            key={z.key}
            className={`dz-zone ${z.quiet ? 'dz-zone--quiet' : ''} ${activeZone === z.key ? 'dz-zone--on' : ''}`}
            style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
            data-testid={`zone-${z.key}`}
          >
            <span className="dz-zone-label">
              <i>{z.icon}</i>
              {z.label}
            </span>
          </div>
        ))}

        {agents.map((a) => (
          <Walker key={a.id} agent={a} target={spots[a.id] ?? spot('d1')} k={k} stack={stacks.get(a.id) ?? 0} onPick={onPick} />
        ))}
      </div>
      <div className="dz-legend" aria-hidden="true">
        <span><i className="dz-dot dz-dot--meet" /> 회의</span>
        <span><i className="dz-dot dz-dot--work" /> 작업</span>
        <span><i className="dz-dot dz-dot--rest" /> 수다</span>
        <span className="dz-tip">캐릭터를 누르면 1:1 직통 지시</span>
      </div>
    </div>
  );
}

export default DioramaMap;

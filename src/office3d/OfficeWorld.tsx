import { useEffect, useMemo, useRef, useState } from 'react';
import { OfficeScene, type AgentActivityInput, type WorldAgentInput } from './world';

export interface BubbleMessage {
  actor: string;
  name: string;
  text: string;
  at: number;
  kind: string;
  chip?: string;
}

interface Props {
  agents: WorldAgentInput[];
  activity: Record<string, AgentActivityInput>;
  speakerId: string | null;
  messages: BubbleMessage[];
  preset: 'overview' | 'meeting' | 'desk';
  onPick?: (id: string) => void;
  height?: number;
  compact?: boolean;
}

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

const PRESETS: { key: 'overview' | 'meeting' | 'desk'; label: string }[] = [
  { key: 'overview', label: '전체 보기' },
  { key: 'meeting', label: '회의실' },
  { key: 'desk', label: '작업석' },
];

export function OfficeWorld({ agents, activity, speakerId, messages, preset, onPick, height = 320, compact }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<OfficeScene | null>(null);
  const bubbleRefs = useRef<Map<string, HTMLElement>>(new Map());
  const setOverlay = (key: string) => (el: HTMLElement | null) => {
    if (el) bubbleRefs.current.set(key, el);
    else bubbleRefs.current.delete(key);
  };
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [view, setView] = useState(preset);
  const [tick, setTick] = useState(0);
  const activeRef = useRef(messages);
  activeRef.current = messages;

  const active = useMemo(() => {
    const latest: Record<string, BubbleMessage> = {};
    for (const m of messages) {
      if (m.kind === 'system') continue;
      const prev = latest[m.actor];
      if (!prev || prev.at <= m.at) latest[m.actor] = m;
    }
    const now = Date.now();
    const rows = Object.values(latest)
      .filter((m) => now - m.at < 9000 && m.kind !== 'user')
      .sort((a, b) => b.at - a.at)
      .slice(0, 1);
    return rows;
  }, [messages, tick]);

  useEffect(() => {
    setView(preset);
  }, [preset]);

  useEffect(() => {
    if (!mountRef.current) return;
    if (!supportsWebGL()) {
      setWebgl(false);
      return;
    }
    try {
      const scene = new OfficeScene(mountRef.current, (id) => onPick?.(id));
      sceneRef.current = scene;
      scene.setAgents(agents);
      setWebgl(true);
      const onResize = () => scene.resize();
      window.addEventListener('resize', onResize);
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => scene.resize()) : null;
      if (ro && mountRef.current) ro.observe(mountRef.current);
      return () => {
        window.removeEventListener('resize', onResize);
        ro?.disconnect();
        scene.dispose();
        sceneRef.current = null;
      };
    } catch {
      setWebgl(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneRef.current?.setAgents(agents);
  }, [agents.map((a) => a.id).join(','), agents.length]);

  useEffect(() => {
    sceneRef.current?.setActivity(activity);
  }, [JSON.stringify(activity)]);

  useEffect(() => {
    sceneRef.current?.setSpeaking(speakerId);
  }, [speakerId]);

  useEffect(() => {
    sceneRef.current?.setPreset(view);
  }, [view, webgl]);

  useEffect(() => {
    const t = window.setInterval(() => setTick((v) => v + 1), 900);
    return () => window.clearInterval(t);
  }, []);

  // 말풍선을 3D 좌표에 붙인다
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const scene = sceneRef.current;
      if (!scene) return;
      for (const [key, el] of bubbleRefs.current) {
        const id = key.slice(key.indexOf(':') + 1);
        const p = scene.project(id);
        el.style.opacity = p.visible ? '1' : '0';
        el.style.transform = `translate(-50%, -100%) translate(${p.x}px, ${p.y}px)`;
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [webgl]);

  const chipOf = (id: string) => activity[id]?.chip;

  if (webgl === false) {
    return (
      <div className={`office3d office3d--flat ${compact ? 'office3d--compact' : ''}`} data-webgl="fallback" style={{ height }}>
        <div className="flat-room">
          <div className="flat-board">오늘의 목표 · 회의 → 작업 → 결과물</div>
          <div className="flat-table">
            {agents.map((a, i) => {
              const angle = (i / Math.max(1, agents.length)) * Math.PI * 2;
              return (
                <span
                  key={a.id}
                  className="flat-agent"
                  style={{
                    background: a.color,
                    left: `calc(50% + ${Math.cos(angle) * 38}% - 22px)`,
                    top: `calc(50% + ${Math.sin(angle) * 34}% - 22px)`,
                  }}
                >
                  {a.name.slice(0, 1)}
                </span>
              );
            })}
          </div>
        </div>
        <div className="office3d-hint">이 기기에서는 3D 대신 간단 보기로 표시합니다</div>
      </div>
    );
  }

  return (
    <div
      className={`office3d ${compact ? 'office3d--compact' : ''}`}
      data-webgl={webgl ? 'ok' : 'pending'}
      data-testid="office3d"
      role="img"
      aria-label="3D 오피스 — AI 직원들이 회의하고 작업하는 공간"
    >
      <div className="office3d-canvas" ref={mountRef} style={{ height }} />
      {webgl === null && (
        <div className="office3d-loading">
          <span />
          오피스 문을 여는 중…
        </div>
      )}
      <div className="bubble-layer" aria-hidden="true">
        {active.map((m) => {
          const agent = agents.find((a) => a.id === m.actor);
          if (!agent) return null;
          return (
            <div
              key={`${m.actor}-${m.at}`}
              ref={setOverlay(`bubble:${m.actor}`)}
              className={`bubble3d ${m.kind === 'preview' || m.kind === 'final' ? 'bubble3d--hi' : ''}`}
              data-testid={`bubble-${m.actor}`}
            >
              <b style={{ color: agent.color }}>{m.name}</b>
              <span>{m.text}</span>
            </div>
          );
        })}
        {agents.map((a) => {
          const chip = chipOf(a.id);
          if (!chip) return null;
          if (active.some((m) => m.actor === a.id)) return null;
          return (
            <div
              key={`chip-${a.id}`}
              ref={setOverlay(`chip:${a.id}`)}
              className="chip3d"
              data-testid={`chip-${a.id}`}
            >
              {chip}
            </div>
          );
        })}
      </div>
      <div className="office3d-controls" role="group" aria-label="카메라 시점">
        {PRESETS.map((p) => (
          <button
            key={p.key}
            type="button"
            className={`cam-btn ${view === p.key ? 'cam-btn--on' : ''}`}
            onClick={() => setView(p.key)}
            data-testid={`cam-${p.key}`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="office3d-tip">드래그로 돌리고, 캐릭터를 눌러보세요</div>
    </div>
  );
}

export default OfficeWorld;

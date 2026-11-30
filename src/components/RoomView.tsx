import { useEffect, useState } from 'react';
import type { Expert } from '../types';
import { Avatar, PRESENCE_LABEL, type Presence } from './Avatar';
import { Icon } from './Icons';

interface RoomViewProps {
  team: Expert[];
  presence?: Record<string, Presence>;
  bubble?: { expertId: string; text: string } | null;
  goals?: string[];
  onSeat?: (id: string) => void;
}

const IDLE_LINES = [
  '좋은 아이디어네요, 숫자로 확인해볼까요?',
  '이번 주에 하나만 해보죠.',
  '첫 화면부터 같이 볼까요?',
  '타깃이 조금 더 선명해졌어요.',
  '리스크 하나만 체크하고 넘어갈게요.',
  '이건 저장되고 공유될 만한데요?',
];

export function RoomView({ team, presence = {}, bubble, goals = ['아이디어 구체화', '핵심 전략 정리', '첫 실행 정하기'], onSeat }: RoomViewProps) {
  const seats = team.slice(0, 6);
  const [ambient, setAmbient] = useState<{ expertId: string; text: string } | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (bubble) return;
    const t = setInterval(() => {
      setTick((v) => v + 1);
    }, 5200);
    return () => clearInterval(t);
  }, [bubble]);

  useEffect(() => {
    if (bubble || !seats.length) {
      setAmbient(null);
      return;
    }
    const seat = seats[tick % seats.length];
    setAmbient({ expertId: seat.id, text: IDLE_LINES[(tick + seats.length) % IDLE_LINES.length] });
  }, [tick, bubble, seats.length]);

  const talking = bubble ?? ambient;

  return (
    <div className="room" data-testid="office-room">
      <div className="room-wall">
        <div className="room-window" aria-hidden="true">
          <span className="room-sun" />
          <span className="room-cloud room-cloud--a" />
          <span className="room-cloud room-cloud--b" />
          <span className="room-tree" />
          <span className="room-frame room-frame--v" />
          <span className="room-frame room-frame--h" />
        </div>

        <div className="room-lamp" aria-hidden="true">
          <span className="room-lamp-cord" />
          <span className="room-lamp-shade" />
          <span className="room-lamp-glow" />
        </div>

        <div className="room-board">
          <span className="room-board-title">
            <Icon name="sparkle" size={13} color="#FFB067" /> 오늘의 목표
          </span>
          <ul>
            {goals.slice(0, 3).map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <span className="room-board-pin room-board-pin--a" />
          <span className="room-board-pin room-board-pin--b" />
        </div>

        <div className="room-shelf" aria-hidden="true">
          <span className="room-book room-book--1" />
          <span className="room-book room-book--2" />
          <span className="room-book room-book--3" />
          <span className="room-plant-sm" />
        </div>

        <div className="room-art" aria-hidden="true">
          <span className="room-art-sun" />
          <span className="room-art-hill" />
        </div>
      </div>

      <div className="room-floor" aria-hidden="true">
        <span className="room-rug" />
      </div>

      <div className="room-seats">
        {seats.map((e, i) => {
          const state = presence[e.id] ?? 'idle';
          const isTalking = talking?.expertId === e.id;
          return (
            <div
              key={e.id}
              className={`seat ${isTalking ? 'seat--active' : ''}`}
              style={{ ['--i' as string]: String(i) }}
            >
              {isTalking && talking && (
                <div className="room-bubble" key={`${talking.expertId}-${talking.text.slice(0, 8)}`}>
                  <span className="room-bubble-name">{e.name}</span>
                  {talking.text}
                </div>
              )}
              <button
                type="button"
                className="seat-btn"
                onClick={() => onSeat?.(e.id)}
                aria-label={`${e.name} ${PRESENCE_LABEL[state]}`}
              >
                <span className="seat-chair" aria-hidden="true" />
                <Avatar expert={e} size={46} presence={state} ring={isTalking} />
              </button>
              <span className="seat-name">{e.name}</span>
              <span className={`seat-dot ${state !== 'idle' ? 'seat-dot--on' : ''}`}>
                {state === 'idle' ? '대기' : PRESENCE_LABEL[state]}
              </span>
            </div>
          );
        })}
        {team.length > 6 && <span className="room-more">+{team.length - 6}명 대기</span>}
      </div>

      <div className="room-desk" aria-hidden="true">
        <span className="desk-mug" />
        <span className="desk-notebook" />
        <span className="desk-pencil" />
        <span className="desk-plant" />
      </div>
    </div>
  );
}

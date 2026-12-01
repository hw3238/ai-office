import { useEffect, useRef, useState } from 'react';
import type { RoamState } from './scene';
import { coffeeSpot, loungeSpot } from './layout';

/**
 * 수다모드 — 대기 중인 직원들이 라운지·커피바·책상 사이를 옮겨 다니며
 * 짧은 일상 대화를 주고받는다. 대화 중에는 두 사람이 서로 가까운 자리에 선다.
 */

interface Script {
  lines: [string, string];
  place: 'lounge' | 'coffee' | 'desks';
}

export const CHATTER_SCRIPTS: Script[] = [
  { place: 'coffee', lines: ['커피 한 잔 하실 분~?', '저요! 오늘은 원두가 새로 들어왔대요.'] },
  { place: 'desks', lines: ['방금 만든 화면 반응 좋네요!', '첫 화면 문구를 조금만 줄이면 더 좋을 것 같아요.'] },
  { place: 'lounge', lines: ['새로운 지시 오면 바로 회의실로 모입시다!', '저는 언제든 준비돼 있어요.'] },
  { place: 'lounge', lines: ['이 소파 진짜 편하다…', '여기 앉으면 생각이 잘 나요.'] },
  { place: 'coffee', lines: ['오늘 몇 개나 만들까요?', '지시 한 번이면 하나씩 뚝딱이죠.'] },
  { place: 'desks', lines: ['버튼 하나만 바꿔도 느낌이 달라져요.', '색은 민트가 잘 어울릴 것 같아요.'] },
  { place: 'lounge', lines: ['창밖 도시가 예쁘네요.', '햇살 좋은 자리는 제가 먼저 앉았어요.'] },
  { place: 'coffee', lines: ['점심은 뭐 먹을까요?', '라운지에서 간단히 먹죠.'] },
  { place: 'desks', lines: ['로그인 폼은 제가 먼저 손봤어요.', '검증은 제가 맡을게요.'] },
  { place: 'lounge', lines: ['새 앱 아이디어가 떠올랐어요!', '지시로 던져주시면 바로 회의 열게요.'] },
  { place: 'coffee', lines: ['오늘 지시는 몇 개 들어올까요?', '많이 들어와도 괜찮아요.'] },
  { place: 'desks', lines: ['첫 문장이 제일 어렵네요.', '그래서 카피는 한 줄만 남깁시다.'] },
  { place: 'lounge', lines: ['잠깐 쉬고 다시 달려요.', '저도 같이 쉴게요.'] },
  { place: 'coffee', lines: ['커피 향이 오피스 전체에 퍼지네요.', '지휘실까지 들리나 봐요.'] },
  { place: 'lounge', lines: ['라운지가 오늘 제일 붐비네요.', '지시가 없을 때만이죠.'] },
];

export function chatterAt(i: number): Script {
  return CHATTER_SCRIPTS[i % CHATTER_SCRIPTS.length];
}

interface Agent {
  id: string;
  guest?: boolean;
}

interface Options {
  agents: Agent[];
  enabled: boolean;
  /** 회의·작업 중에는 수다를 멈춘다 */
  busy: boolean;
}

let pick = 0;
function nextIndex(n: number): number {
  pick = (pick + 3) % Math.max(1, n);
  return pick;
}

export function useRoaming({ agents, enabled, busy }: Options): RoamState {
  const [roam, setRoam] = useState<RoamState>({});
  const timers = useRef<number[]>([]);
  const phase = useRef(0);
  const agentsRef = useRef(agents);
  agentsRef.current = agents;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const busyRef = useRef(busy);
  busyRef.current = busy;

  useEffect(() => {
    const clear = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(fn, ms);
      timers.current.push(t);
    };

    if (!enabled || busy) {
      clear();
      setRoam({});
      return clear;
    }

    let cancelled = false;
    const beat = () => {
      if (cancelled) return;
      const list = agentsRef.current.filter((a) => !a.guest);
      if (!enabledRef.current || busyRef.current || list.length < 2) {
        setRoam({});
        later(beat, 4000);
        return;
      }
      phase.current += 1;
      const script = chatterAt(nextIndex(CHATTER_SCRIPTS.length));
      const pairStart = (phase.current * 2) % list.length;
      const a = list[pairStart];
      let b = list[(pairStart + 1 + (phase.current % 2)) % list.length];
      if (b.id === a.id) b = list[(pairStart + 2) % list.length];
      const place = script.place;
      const spots: string[] =
        place === 'lounge'
          ? [loungeSpot(phase.current), loungeSpot(phase.current + 3)]
          : place === 'coffee'
            ? [coffeeSpot(phase.current), coffeeSpot(phase.current + 2)]
            : ['d1', 'd6'];
      const [spotA, spotB] = spots;
      const now = Date.now();
      setRoam((prev) => ({
        ...prev,
        [a.id]: { spot: spotA, text: script.lines[0], at: now },
        [b.id]: { spot: spotB, text: script.lines[1], at: now + 1600 },
      }));
      later(() => {
        if (cancelled) return;
        setRoam((prev) => ({
          ...prev,
          [a.id]: { ...prev[a.id], spot: spotA },
          [b.id]: { ...prev[b.id], spot: spotB },
        }));
      }, 5600);
      later(() => {
        if (cancelled) return;
        setRoam((prev) => {
          const next: RoamState = { ...prev };
          [a.id, b.id].forEach((id) => {
            if (next[id]) next[id] = { spot: next[id].spot };
          });
          return next;
        });
      }, 7200);
      later(beat, 9000);
    };

    const first = window.setTimeout(beat, 1100);
    timers.current.push(first);
    return () => {
      cancelled = true;
      clear();
    };
  }, [enabled, busy, agents.map((a) => a.id).join(',')]);

  return enabled && !busy ? roam : {};
}

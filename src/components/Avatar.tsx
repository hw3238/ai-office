import type { Expert } from '../types';
import { asset } from '../store';

export type Presence = 'idle' | 'talk' | 'think' | 'write' | 'done';

interface AvatarProps {
  expert: Expert;
  size?: number;
  presence?: Presence;
  ring?: boolean;
  dim?: boolean;
}

export const PRESENCE_LABEL: Record<Presence, string> = {
  idle: '대기 중',
  talk: '발언 중',
  think: '분석 중',
  write: '작성 중',
  done: '정리 완료',
};

export function Avatar({ expert, size = 44, presence = 'idle', ring = false, dim = false }: AvatarProps) {
  const style = {
    width: size,
    height: size,
    background: expert.avatar
      ? '#F4EEE6'
      : `linear-gradient(140deg, ${expert.color}, ${expert.color}AA)`,
    boxShadow: ring ? `0 0 0 3px #fff, 0 0 0 5px ${expert.color}55` : undefined,
  };
  return (
    <span
      className={`avatar ${presence !== 'idle' ? `avatar--${presence}` : ''} ${dim ? 'avatar--dim' : ''}`}
      style={style}
      data-expert={expert.id}
    >
      {expert.avatar ? (
        <img src={asset(expert.avatar)} alt={`${expert.name} 프로필`} loading="lazy" />
      ) : (
        <b style={{ fontSize: Math.round(size * 0.42) }}>{expert.glyph ?? expert.name.slice(0, 1)}</b>
      )}
    </span>
  );
}

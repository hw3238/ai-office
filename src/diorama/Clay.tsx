import { propOf } from './layout';

/** 말풍선·대화·시트에서 쓰는 작은 클레이 얼굴 */
export function ClayFace({
  name,
  color,
  guest,
  size = 28,
  id,
}: {
  name: string;
  color: string;
  guest?: boolean;
  size?: number;
  id?: string;
}) {
  return (
    <span
      className={`clayface ${guest ? 'clayface--guest' : ''}`}
      style={{ ['--c' as string]: color, width: size, height: size }}
      aria-hidden="true"
      data-id={id}
    >
      <span className="clayface-gloss" />
      <span className="clayface-blush clayface-blush--l" />
      <span className="clayface-blush clayface-blush--r" />
      <span className="clayface-eye clayface-eye--l" />
      <span className="clayface-eye clayface-eye--r" />
      <span className="clayface-mouth" />
      <span className="clayface-prop">{propOf(id ?? name, guest)}</span>
    </span>
  );
}

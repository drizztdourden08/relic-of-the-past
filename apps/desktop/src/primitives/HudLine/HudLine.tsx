/* @layer renderer-hud @kind component */
import type { HudLineProps } from './HudLine.type';

const HudLine = (props: HudLineProps) => {
  const { points, color, width, dot, scale } = props;
  const drawn = points.map(({ x, y }) => ({ x: x * scale, y: y * scale }));
  const end = drawn.at(-1);

  return (
    <svg width={1} height={1} style={{ display: 'block', overflow: 'visible', pointerEvents: 'none' }} aria-hidden>
      <polyline
        points={drawn.map(({ x, y }) => `${x},${y}`).join(' ')}
        fill="none" stroke={color} strokeWidth={width * scale} strokeLinejoin="miter"
      />
      {dot > 0 && end && <circle cx={end.x} cy={end.y} r={(dot * scale) / 2} fill={color} />}
    </svg>
  );
};

export { HudLine };

/* @layer shared-hud @kind logic */
import type { Side, Span } from './touch-pad.type';

const grownAt = ({ at, length }: Span, side: Side, free: Span, zoom: number): number => {
  const size = length * zoom;
  if (side === 'middle') return at + (length - size) / 2;
  return side === 'start' ? Math.max(at, free.at) : Math.min(at + length, free.at + free.length) - size;
};

export { grownAt };

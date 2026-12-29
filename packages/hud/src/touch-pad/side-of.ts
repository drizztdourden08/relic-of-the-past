/* @layer shared-hud @kind logic */
import { SIDE_SHARE } from './touch-pad.constants';
import type { Side, Span } from './touch-pad.type';

const sideOf = ({ at, length }: Span, whole: number): Side => {
  const middle = (at + length / 2) / whole;
  if (middle < SIDE_SHARE) return 'start';
  return middle > 1 - SIDE_SHARE ? 'end' : 'middle';
};

export { sideOf };

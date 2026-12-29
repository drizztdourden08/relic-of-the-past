/* @layer package @kind logic */
import { HIDE_LIMITS } from './hide-rules.constants';
import type { PieceSize } from './hide-rules.type';

const growingSizes = (first: number, last: PieceSize, steps: number): PieceSize[] => {
  if (steps <= 1) return [last];
  const end = last === 'whole' ? HIDE_LIMITS.pieceSize.max : last;
  const growth = (end / first) ** (1 / (steps - 1));
  return Array.from({ length: steps }, (_unused, step) => (step === steps - 1 ? last : Math.round(first * growth ** step)));
};

export { growingSizes };

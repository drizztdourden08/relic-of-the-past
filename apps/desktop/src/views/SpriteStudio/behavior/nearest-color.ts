/* @layer renderer-components @kind logic */
import { hexRgb } from './hex-rgb';

type ColorSpan = { row: readonly string[]; first: number; count: number };

const nearestColor = ({ row, first, count }: ColorSpan, rgb: readonly number[]): number => {
  let best = first;
  let bestGap = Number.POSITIVE_INFINITY;
  for (let index = first; index < first + count; index += 1) {
    const gap = hexRgb(row[index]).reduce((sum, value, channel) => sum + (value - rgb[channel]) ** 2, 0);
    if (gap < bestGap) {
      best = index;
      bestGap = gap;
    }
  }
  return best;
};

export { nearestColor };

/* @layer bridge-wasm @kind logic */
import type { WideLevels } from '../level-slope';
import { LONGEST_RAMP, RIM_TILES, SAME_LEVEL } from './rimmed-land.constants';
import type { BorderLine } from './rimmed-land.type';

const meetingHeight = ({ cells, lifts, isSolved }: WideLevels, pair: readonly number[]): number | null => {
  if (pair.some((cell) => cells[cell] === 'cliff' || cells[cell] === 'sky')) return null;
  const known = pair.filter((cell) => isSolved[cell] === 1).map((cell) => Number(cells[cell] ?? 0) + (lifts[cell] ?? 0)), [one = 0, other = one] = known;
  return known.length === 0 || Math.abs(one - other) >= SAME_LEVEL ? null : (one + other) / 2;
};

const acrossRamps = (heights: readonly (number | null)[], isRamp: (at: number) => boolean): (number | null)[] => {
  const out = heights.slice();
  for (const [at, height] of heights.entries()) {
    if (height === null) continue;
    let end = at + 1;
    while (end - at <= LONGEST_RAMP && heights[end] === null && isRamp(end)) end += 1;
    const after = heights[end];
    if (typeof after !== 'number') continue;
    for (let gap = at + 1; gap < end; gap += 1) out[gap] = height + ((after - height) * (gap - at)) / (end - at);
  }
  return out;
};

const borderHeights = (wide: WideLevels, { start, along, inward }: BorderLine): (number | null)[] => {
  const pairs = Array.from({ length: wide.size - 2 * RIM_TILES }, (_, at) => [start + at * along, start + at * along - inward] as const);
  return acrossRamps(pairs.map((pair) => meetingHeight(wide, pair)), (at) => pairs[at]?.some((cell) => wide.cells[cell] === null) === true);
};

export { borderHeights };

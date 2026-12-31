/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { riseAt } from '../rise-at';
import { valueAt } from '../value-at';
import { boxOfThing } from './box-of-thing';
import { cellInside } from './cell-inside';
import { EVEN } from './snow-things.constants';
import type { ThingProfile, ThingWork } from './snow-things.type';

const evenTop = ({ tops, left, right, high, low }: Omit<ThingProfile, 'evened'>, x: number): number => {
  const deepest = high + (low - high + 1) * EVEN.deepest;
  let sum = 0, many = 0;
  for (let near = Math.max(left, x - EVEN.reach); near <= Math.min(right, x + EVEN.reach); near += 1) {
    if (valueAt(tops, near) < 0) continue;
    sum += Math.min(valueAt(tops, near), deepest);
    many += 1;
  }
  return many > 0 ? sum / many : high;
};

const profileOfThing = ({ draft, owners }: ThingWork, found: FoundObject, number: number): ThingProfile | null => {
  const { x, y, width, height } = boxOfThing(found), tops = new Float32Array(width).fill(-1);
  const drawn = { tops, left: width, right: -1, high: height, low: 0, peak: 0 };
  for (let at = 0; at < width * height; at += 1) {
    const col = Math.floor(at / height), row = at % height, cell = cellInside(draft, x + col, y + row);
    if (cell < 0 || owners[cell] !== number) continue;
    drawn.peak = Math.max(drawn.peak, riseAt(draft.scene, cell));
    drawn.low = Math.max(drawn.low, row);
    if (valueAt(tops, col) >= 0) continue;
    tops[col] = row;
    drawn.left = Math.min(drawn.left, col);
    drawn.right = Math.max(drawn.right, col);
    drawn.high = Math.min(drawn.high, row);
  }
  if (drawn.right < drawn.left) return null;
  const evened = tops.slice();
  for (let col = drawn.left; col <= drawn.right; col += 1) evened[col] = evenTop(drawn, col);
  return { ...drawn, evened };
};

export { profileOfThing };

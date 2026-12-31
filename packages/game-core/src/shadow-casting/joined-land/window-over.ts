/* @layer bridge-wasm @kind logic */
import { SEEN_BESIDE, WINDOW_STEP, WORLD_PX } from './joined-land.constants';
import type { LandReach, Rect } from './joined-land.type';

type Span = readonly [from: number, to: number];

const spanOver = ([from, to]: Span, { beside, world, before }: { beside: number; world: number; before: Span | null }): Span => {
  const size = Math.min(world, (Math.ceil((to - from + 2 * beside) / WINDOW_STEP) + 1) * WINDOW_STEP);
  const isWide = before !== null && before[1] - before[0] === size;
  if (isWide && (before[0] === 0 || from - before[0] >= beside) && (before[1] === world || before[1] - to >= beside)) return before;
  const start = Math.max(0, Math.min(world - size, Math.round(((from + to - size) / 2) / WINDOW_STEP) * WINDOW_STEP));
  return [start, start + size];
};

const windowOver = (seen: Rect, reach: LandReach, before: Rect | null, world = WORLD_PX): Rect => {
  const beside = SEEN_BESIDE[reach];
  const [left, right] = spanOver([seen.left, seen.right], { beside, world, before: before && [before.left, before.right] });
  const [top, bottom] = spanOver([seen.top, seen.bottom], { beside, world, before: before && [before.top, before.bottom] });
  return before?.left === left && before.top === top && before.right === right && before.bottom === bottom ? before : { left, top, right, bottom };
};

export { windowOver };

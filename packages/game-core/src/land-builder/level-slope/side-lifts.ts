/* @layer bridge-wasm @kind logic */
import type { GroundCell } from '@rotp/game-data';
import type { KnownLift, SideLifts } from './level-slope.type';

const between = (at: number, before: KnownLift, after: KnownLift): number => (after.at > before.at ? before.lift + ((after.lift - before.lift) * (at - before.at)) / (after.at - before.at) : before.lift);

const filledAlong = (lifts: readonly (number | null)[]): Float32Array => {
  const known = lifts.flatMap((lift, at): KnownLift[] => (lift === null ? [] : [{ lift, at }]));
  return Float32Array.from(lifts, (_, at) => {
    const after = known.find((one) => one.at >= at) ?? known.at(-1), before = known.filter((one) => one.at < at).at(-1) ?? after;
    return before && after ? between(at, before, after) : 0;
  });
};

const sideLifts = (cells: readonly GroundCell[], lifts: Float32Array, size: number): SideLifts => {
  const along = (cellAt: (at: number) => number): Float32Array => filledAlong(Array.from({ length: size }, (_, at) => (typeof cells[cellAt(at)] === 'number' ? lifts[cellAt(at)] ?? 0 : null)));
  return { left: along((at) => at * size), right: along((at) => at * size + size - 1), top: along((at) => at), bottom: along((at) => (size - 1) * size + at) };
};

export { sideLifts };

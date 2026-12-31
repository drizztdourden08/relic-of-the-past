/* @layer bridge-wasm @kind logic */
import type { GroundCell } from '@rotp/game-data';
import type { SideLifts } from './level-slope.type';

const filledAlong = (lifts: readonly (number | null)[]): Float32Array => {
  const out = new Float32Array(lifts.length), known = lifts.flatMap((lift, at) => (lift === null ? [] : [{ lift, at }]));
  let next = 0;
  for (let at = 0; at < out.length; at += 1) {
    while (next < known.length && (known[next]?.at ?? 0) < at) next += 1;
    const after = known[next], before = known[next - 1] ?? after;
    if (!before) continue;
    const share = after && after.at > before.at ? (at - before.at) / (after.at - before.at) : 0;
    out[at] = before.lift + ((after ?? before).lift - before.lift) * share;
  }
  return out;
};

const sideLifts = (cells: readonly GroundCell[], lifts: Float32Array, size: number): SideLifts => {
  const along = (cellAt: (at: number) => number): Float32Array => filledAlong(Array.from({ length: size }, (_, at) => (typeof cells[cellAt(at)] === 'number' ? lifts[cellAt(at)] ?? 0 : null)));
  return { left: along((at) => at * size), right: along((at) => at * size + size - 1), top: along((at) => at), bottom: along((at) => (size - 1) * size + at) };
};

export { sideLifts };

/* @layer bridge-wasm @kind logic */
import { liftLimits } from './lift-limits';
import { HALF_STEPS, SHARE_ROUNDS } from './woods.constants';

const shareFeet = (rise: Uint8Array, width: number): Uint8Array => {
  const last = rise.length - 1, limits = liftLimits(rise, width);
  const lift = (at: number, from: number, loss: number): void => {
    const own = rise[at] ?? 0, kept = Math.min(limits[at] ?? 0, (rise[from] ?? 0) - loss);
    if (own !== 0 && kept > own) rise[at] = kept;
  };
  for (let round = 0; round < SHARE_ROUNDS; round += 1) {
    for (let at = 0; at <= last; at += 1) {
      lift(at, at - width, HALF_STEPS);
      if (at % width !== 0) lift(at, at - 1, 1);
    }
    for (let at = last; at >= 0; at -= 1) {
      lift(at, at + width, HALF_STEPS);
      if (at % width !== width - 1) lift(at, at + 1, 1);
    }
  }
  return rise.map((half) => half / HALF_STEPS);
};

export { shareFeet };

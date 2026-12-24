/* @layer renderer-lib @kind logic */
import { schemeRuntime } from './scheme-runtime-state';

const heldBackMask = (mask: number): number => {
  const hold = schemeRuntime.releaseHold;
  if (!hold) return mask;
  const held = (hold.mask ?? mask) & mask;
  schemeRuntime.releaseHold = held === 0 ? null : { ...hold, mask: held };
  return mask & ~held;
};

export { heldBackMask };

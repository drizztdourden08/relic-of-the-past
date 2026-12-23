/* @layer renderer-lib @kind logic */
import { isEmptyMask, sharedMask, withoutMask } from '../../scheme/function-mask';
import { schemeRuntime } from './scheme-runtime-state';
import type { FunctionMask } from '../../scheme/function-mask';

const heldBackPresses = (pressed: FunctionMask): FunctionMask => {
  const hold = schemeRuntime.releaseHold;
  if (!hold) return pressed;
  const first = hold.keepDpad ? { ...pressed, dpad: 0 } : pressed;
  const held = hold.pressed ? sharedMask(hold.pressed, pressed) : first;
  schemeRuntime.releaseHold = isEmptyMask(held) ? null : { ...hold, pressed: held };
  return withoutMask(pressed, held);
};

export { heldBackPresses };

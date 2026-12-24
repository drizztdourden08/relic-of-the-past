/* @layer renderer-lib @kind logic */
import { schemeRuntime } from './scheme-runtime-state';

const holdUntilRelease = (keepDpad = false): void => {
  schemeRuntime.releaseHold = { pressed: null, mask: null, keepDpad };
};

export { holdUntilRelease };

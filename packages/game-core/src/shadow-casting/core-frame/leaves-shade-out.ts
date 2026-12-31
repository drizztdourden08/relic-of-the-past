/* @layer bridge-wasm @kind logic */
import { KEPT_FLAG, LEFT_OUT_FLAG } from './core-frame.constants';
import { lightWants } from './light-wants';

const leavesShadeOut = (isEarly = false): boolean => ((isEarly ? lightWants.whenLit : lightWants.flags) & (LEFT_OUT_FLAG | KEPT_FLAG)) === LEFT_OUT_FLAG;

export { leavesShadeOut };

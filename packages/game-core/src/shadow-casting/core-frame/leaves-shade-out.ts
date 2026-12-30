/* @layer bridge-wasm @kind logic */
import { LEFT_OUT_FLAG } from './core-frame.constants';
import { lightWants } from './light-wants';

const leavesShadeOut = (): boolean => (lightWants.flags & LEFT_OUT_FLAG) !== 0;

export { leavesShadeOut };

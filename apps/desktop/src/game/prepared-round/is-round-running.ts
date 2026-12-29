/* @layer bridge-wasm @kind logic */
import { roundHolder } from './round-holder';

const isRoundRunning = (): boolean => roundHolder.before !== null;

export { isRoundRunning };

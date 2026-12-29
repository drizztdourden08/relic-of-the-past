/* @layer bridge-wasm @kind logic */
import { statesRefused } from './states-refused';

const stateLoadRefused = (): boolean => statesRefused('state-load');

export { stateLoadRefused };

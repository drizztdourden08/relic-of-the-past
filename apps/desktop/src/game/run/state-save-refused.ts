/* @layer bridge-wasm @kind logic */
import { statesRefused } from './states-refused';

const stateSaveRefused = (): boolean => statesRefused('state-save');

export { stateSaveRefused };

/* @layer bridge-wasm @kind logic */
import { loadStateFromBuffer } from '../state-buffers';
import { roundHolder } from './round-holder';

const restartPreparedRound = (): boolean => roundHolder.state !== null && loadStateFromBuffer(roundHolder.state);

export { restartPreparedRound };

/* @layer bridge-wasm @kind logic */
import { SHARED_PROGRESS_BIT, gateWord5State } from '@rotp/randomizer';
import { writeGateWord5 } from './write-gate-word-5';

const setSharedProgressBit = (isOn: boolean): void => {
  gateWord5State.sharedBit = isOn ? SHARED_PROGRESS_BIT : 0;
  writeGateWord5();
};

export { setSharedProgressBit };

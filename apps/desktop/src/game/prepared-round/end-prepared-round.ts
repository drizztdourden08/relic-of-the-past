/* @layer bridge-wasm @kind logic */
import { wasmSetOpenWorld } from '@rotp/game-core';
import { startSramSync } from '../sram-sync';
import { loadStateFromBuffer } from '../state-buffers';
import { forgetRound } from './forget-round';
import { roundHolder } from './round-holder';

const endPreparedRound = (): boolean => {
  const { before } = roundHolder;
  if (before === null) return false;
  wasmSetOpenWorld([]);
  if (!loadStateFromBuffer(before)) return false;
  forgetRound();
  startSramSync();
  return true;
};

export { endPreparedRound };

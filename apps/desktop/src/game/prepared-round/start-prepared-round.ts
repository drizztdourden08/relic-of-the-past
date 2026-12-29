/* @layer bridge-wasm @kind logic */
import { captureStateBuffer, wasmSetOpenWorld } from '@rotp/game-core';
import type { OpenWorldSwitch } from '@rotp/game-core';
import { dropSramSync, startSramSync } from '../sram-sync';
import { loadStateFromBuffer } from '../state-buffers';
import { buildRound } from './build-round';
import type { BuiltRound, PreparedRound, RoundStart } from './prepared-round.type';
import { forgetRound } from './forget-round';
import { roundHolder } from './round-holder';
import { roundRefusal } from './round-refusal';
import { roundSwitches } from './round-switches';

const enterRound = (state: ArrayBuffer, openWorld: readonly OpenWorldSwitch[]): RoundStart => {
  const failure = roundRefusal();
  if (failure) return { ok: false, failure };
  const before = captureStateBuffer();
  if (!before) return { ok: false, failure: 'capture-failed' };
  dropSramSync();
  Object.assign(roundHolder, { before, state });
  wasmSetOpenWorld(openWorld);
  if (loadStateFromBuffer(state)) return { ok: true };
  wasmSetOpenWorld([]);
  forgetRound();
  startSramSync();
  return { ok: false, failure: 'state-refused' };
};

const startPreparedRound = async (round: PreparedRound, building: Promise<BuiltRound> = buildRound(round)): Promise<RoundStart> => {
  const built = await building;
  return built.ok ? enterRound(built.bytes, roundSwitches(round.rules)) : built;
};

export { startPreparedRound };

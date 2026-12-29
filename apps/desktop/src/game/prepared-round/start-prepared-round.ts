/* @layer bridge-wasm @kind logic */
import { captureStateBuffer, wasmSetOpenWorld } from '@rotp/game-core';
import type { OpenWorldSwitch } from '@rotp/game-core';
import { dropSramSync, startSramSync } from '../sram-sync';
import { stampStateBuffer } from '../state-stamp';
import { loadStateFromBuffer } from '../state-buffers';
import { buildRound } from './build-round';
import type { BuiltRound, PreparedRound, RoundStart } from './prepared-round.type';
import { forgetRound } from './forget-round';
import { roundHolder } from './round-holder';
import { roundRefusal } from './round-refusal';
import { roundSwitches } from './round-switches';

const enterRound = async (state: ArrayBuffer, openWorld: readonly OpenWorldSwitch[]): Promise<RoundStart> => {
  const failure = roundRefusal();
  if (failure) return { ok: false, failure };
  const captured = captureStateBuffer();
  if (!captured) return { ok: false, failure: 'capture-failed' };
  const before = await stampStateBuffer(captured);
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

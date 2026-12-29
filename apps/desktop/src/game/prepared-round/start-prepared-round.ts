/* @layer bridge-wasm @kind logic */
import { captureStateBuffer, getProfileId, wasmSetOpenWorld } from '@rotp/game-core';
import type { OpenWorldSwitch } from '@rotp/game-core';
import { buildState } from '../save-studio-build';
import { dropSramSync, startSramSync } from '../sram-sync';
import { loadStateFromBuffer } from '../state-buffers';
import { ROUND_SLOT } from './prepared-round.constants';
import type { PreparedRound, RoundStart } from './prepared-round.type';
import { forgetRound } from './forget-round';
import { roundHolder } from './round-holder';
import { roundRefusal } from './round-refusal';
import { roundSram } from './round-sram';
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

const startPreparedRound = async (round: PreparedRound): Promise<RoundStart> => {
  const failure = roundRefusal();
  if (failure) return { ok: false, failure };
  const profileId = getProfileId();
  if (!profileId) return { ok: false, failure: 'no-game' };
  const sram = roundSram(round.playerName, round.rules.items);
  if (!sram) return { ok: false, failure: 'bad-name' };
  const openWorld = roundSwitches(round.rules);
  const built = await buildState({ sram, slot: ROUND_SLOT, place: round.place, profileId, openWorld });
  return built.ok ? enterRound(built.bytes, openWorld) : built;
};

export { startPreparedRound };

/* @layer bridge-wasm @kind logic */
import { getProfileId } from '@rotp/game-core';
import { buildState } from '../save-studio-build';
import { stampStateBuffer } from '../state-stamp';
import { ROUND_SLOT } from './prepared-round.constants';
import type { BuiltRound, PreparedRound } from './prepared-round.type';
import { roundRefusal } from './round-refusal';
import { roundSram } from './round-sram';
import { roundSwitches } from './round-switches';

const buildRound = async ({ playerName, place, rules }: PreparedRound): Promise<BuiltRound> => {
  const failure = roundRefusal();
  if (failure) return { ok: false, failure };
  const profileId = getProfileId();
  if (!profileId) return { ok: false, failure: 'no-game' };
  const sram = roundSram(playerName, rules.items);
  if (!sram) return { ok: false, failure: 'bad-name' };
  const built = await buildState({ sram, slot: ROUND_SLOT, place, profileId, openWorld: roundSwitches(rules) });
  return built.ok ? { ok: true, bytes: await stampStateBuffer(built.bytes) } : built;
};

export { buildRound };

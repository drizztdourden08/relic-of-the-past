/* @layer bridge-wasm @kind logic */
import { getProfileId, isCoreReady, liveSettingsNow } from '@rotp/game-core';
import { currentRun } from '../randomizer-client/run-kind';
import { stateLoadRefused } from '../run';
import type { RoundRefusal } from './prepared-round.type';
import { roundHolder } from './round-holder';

const roundRefusal = (): RoundRefusal | null => {
  if (!isCoreReady() || !getProfileId()) return 'no-game';
  if (roundHolder.before !== null) return 'round-running';
  if (currentRun().kind !== 'normal') return 'seed-in-play';
  if (liveSettingsNow()?.vanillaSafe === true) return 'vanilla-safe';
  return stateLoadRefused() ? 'timed-run' : null;
};

export { roundRefusal };

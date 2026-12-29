/* @layer renderer-app @kind logic */
import { appRandomizerLog } from '@drizztdourden08/brock-randomizer/renderer';
import type { RandomizerLog } from '@drizztdourden08/brock-randomizer';
import { activeRace } from '@app/game/race/active-race';
import { log } from '@app/log-bus';
import { HIDDEN_SEED, SPHERE_COUNT } from './rotp-log.constants';

const withoutRaceSeed = (message: string): string => {
  const seed = activeRace()?.hiddenSeed ?? null;
  return seed === null ? message : message.replaceAll(seed, HIDDEN_SEED).replace(SPHERE_COUNT, '');
};

const rotpLog: RandomizerLog = (message, level, line) => {
  const shown = withoutRaceSeed(message);
  if (line === 'rerollFailed') log.error(shown);
  else appRandomizerLog(shown, level);
};

export { rotpLog };

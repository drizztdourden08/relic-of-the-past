/* @layer renderer-lib @kind logic */
import { log } from '@app/log-bus';
import { activeRace } from './active-race';

const logSeedSecret = (line: string): void => {
  if (activeRace() === undefined) log.randomizer(line);
};

export { logSeedSecret };

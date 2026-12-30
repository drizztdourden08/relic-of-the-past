/* @layer renderer-lib @kind logic */
import { log } from '@app/log-bus';
import { seedSecrets } from '@app/game/told/seed-secrets';
import { activeRace } from './active-race';

const logSeedSecret = (line: string): void => {
  if (activeRace() === undefined && !seedSecrets.areKept) log.randomizer(line);
};

export { logSeedSecret };

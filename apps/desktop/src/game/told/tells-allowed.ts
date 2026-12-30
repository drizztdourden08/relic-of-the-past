/* @layer renderer-lib @kind logic */
import { TELLS_EVERYTHING, leastTelling } from '@rotp/randomizer';
import type { TrackerTells } from '@rotp/randomizer';
import type { TellingLimits } from './told.type';

const tellsAllowed = ({ seed, isFinished, isRace }: Omit<TellingLimits, 'own'>): TrackerTells =>
  leastTelling([isFinished ? TELLS_EVERYTHING : seed ?? TELLS_EVERYTHING, isRace ? 'revealed' : TELLS_EVERYTHING]);

export { tellsAllowed };

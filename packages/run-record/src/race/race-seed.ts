/* @layer shared-run @kind logic */
import { RACE_SEED_MARK } from './race.constants';

const raceSeedOf = (drawn: string): string => `${RACE_SEED_MARK}${drawn}`;

const isRaceSeed = (seed: string): boolean => seed.trim().toLowerCase().startsWith(RACE_SEED_MARK);

const openSeed = (typed: string): string => (isRaceSeed(typed) ? `open-${typed.trim()}` : typed);

const raceSeed = { of: raceSeedOf, is: isRaceSeed, open: openSeed };

export { raceSeed };

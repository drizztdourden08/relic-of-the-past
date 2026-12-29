/* @layer package @kind logic */
import { seededShare } from '../seed/seeded-share';
import type { PictureSpot } from './picture.type';

const spotOfRound = (seed: string, round: number): PictureSpot => ({
  across: seededShare(seed, `across:${round}`),
  down: seededShare(seed, `down:${round}`),
});

export { spotOfRound };

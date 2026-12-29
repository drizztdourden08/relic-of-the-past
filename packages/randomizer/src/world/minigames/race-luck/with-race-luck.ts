/* @layer shared-game @kind logic */
import type { Placement } from '../../fill/placement.type';
import { ORIGINAL_LUCK } from './original-luck.constants';

/** In a race no player may be luckier than another, so original luck is drawn by the seed as well. */
const withRaceLuck = (placement: Placement): Placement => {
  const { lists = {}, prices = {}, ...rest } = placement.minigames ?? {};
  return { ...placement, minigames: { ...rest, lists: { ...ORIGINAL_LUCK, ...lists }, prices } };
};

export { withRaceLuck };

/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { PROGRESSIVE_FAMILIES } from '../progressive/progressive-families.constants';
import { isRandomOrder } from '../progressive/progressive-modes';
import { tickedIndexesOf } from '../progressive/progressive-reach';
import type { GearLevels, GearWorld } from './gear-setting.type';

const levelGearOf = (levels: GearLevels, { progressiveTiers, progressiveModes }: GearWorld): ItemId[] =>
  PROGRESSIVE_FAMILIES.flatMap(({ id, poolItem, tiers }) => {
    const level = levels[id];
    const steps = tickedIndexesOf(progressiveTiers, id).filter((step) => step < level);
    const found = steps.flatMap((step) => (isRandomOrder(progressiveModes, id) ? tiers[step] ?? [] : [poolItem]));
    const wanted = tiers[level - 1];
    return wanted === undefined || steps.includes(level - 1) ? found : [...found, wanted];
  });

export { levelGearOf };

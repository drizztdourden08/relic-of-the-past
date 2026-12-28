/* @layer renderer-hud @kind constants */
import { SHARED_SLOT } from '@rotp/game-data';
import { BOOMERANG_ITEM, BOW_ITEM, MUSHROOM, POWDER_ITEM } from './menu-data.constants';

const PAIR_BITS: Readonly<Record<number, number>> = {
  [BOW_ITEM]: SHARED_SLOT.bothBows,
  [BOOMERANG_ITEM]: SHARED_SLOT.blueBoomerang | SHARED_SLOT.redBoomerang,
  [POWDER_ITEM]: SHARED_SLOT.mushroom | SHARED_SLOT.powder,
};

const BOOMERANG_BITS: Readonly<Record<number, number>> = {
  1: SHARED_SLOT.blueBoomerang, 2: SHARED_SLOT.redBoomerang,
};

const POUCH_VALUES: Readonly<Record<string, number>> = { [MUSHROOM]: 1, 'magic-powder': 2 };

export { BOOMERANG_BITS, PAIR_BITS, POUCH_VALUES };

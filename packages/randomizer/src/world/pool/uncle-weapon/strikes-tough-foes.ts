/* @layer shared-game @kind logic */
import { ITEM } from '../../item-ids';
import { UNCLE_SWORD_CANDIDATES } from '../standard-escape';
import type { ItemId } from '@rotp/game-data';
import type { ItemKey } from '../../item-ids';

const strikesToughFoes = (item: ItemKey): boolean =>
  item === ITEM.hammer || UNCLE_SWORD_CANDIDATES.includes(item as ItemId);

export { strikesToughFoes };

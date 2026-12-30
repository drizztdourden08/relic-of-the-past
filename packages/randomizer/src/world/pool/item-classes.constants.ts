/* @layer shared-game @kind constants */
import { EXPLOSIVES_UPGRADE_NAMES, PROJECTILES_UPGRADE_NAMES } from '@rotp/game-data';
import { itemKeyOfName } from '../display-names/item-key-name';
import { RETRO_QUIVER_ITEM } from '../retro/retro-bow.constants';
import { ITEM } from '../item-ids';
import { itemsClassed } from './items-classed';
import type { ItemKey } from '../item-ids';

const PROGRESSION_ITEMS: ReadonlySet<ItemKey> = new Set<ItemKey>([
  ...itemsClassed('progression'),
  ...EXPLOSIVES_UPGRADE_NAMES.map(itemKeyOfName),
  ...PROJECTILES_UPGRADE_NAMES.map(itemKeyOfName),
  RETRO_QUIVER_ITEM,
]);

const USEFUL_ITEMS: ReadonlySet<ItemKey> = new Set<ItemKey>(itemsClassed('useful'));

const HEART_ITEMS: ReadonlySet<ItemKey> = new Set<ItemKey>([
  ITEM.bossHeartContainer, ITEM.sanctuaryHeartContainer, ITEM.pieceOfHeart,
]);

export { HEART_ITEMS, PROGRESSION_ITEMS, USEFUL_ITEMS };

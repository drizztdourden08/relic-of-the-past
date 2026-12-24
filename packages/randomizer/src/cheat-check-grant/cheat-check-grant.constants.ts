/* @layer bridge-wasm @kind constants */
import type { CheckKind, ItemId } from '@rotp/game-data';
import { ITEM } from '../world/item-ids';
import type { OriginalRefusal } from './cheat-check-grant.type';

const FALLBACK_VANILLA_ID = 0x17;
const FALLBACK_VANILLA_LABEL = 'Piece of Heart';

const REFUSAL_OF_KIND: Readonly<Partial<Record<CheckKind, OriginalRefusal>>> = {
  event: 'event', prize: 'prize', boss: 'boss', 'shop-slot': 'shop-or-pond', 'pond-slot': 'shop-or-pond',
};

const REFUSAL_OF_ITEM: Readonly<Partial<Record<ItemId, OriginalRefusal>>> = {
  [ITEM.masterSword]: 'story-item',
  [ITEM.smallKey]: 'dungeon-item',
  [ITEM.bigKey]: 'dungeon-item',
  [ITEM.map]: 'dungeon-item',
  [ITEM.compass]: 'dungeon-item',
};

export { FALLBACK_VANILLA_ID, FALLBACK_VANILLA_LABEL, REFUSAL_OF_ITEM, REFUSAL_OF_KIND };

/* @layer shared-game @kind constants */
import { all } from '@rotp/game-data';
import { shopSlotFactsOf } from './shop-slot-facts-of';
import type { ShopSlotFacts, ShopWorld } from '../shop-slot.type';

const CANONICAL_SLOTS: readonly ShopSlotFacts[] = all('check')
  .filter((check) => check.kind === 'shop-slot')
  .map(shopSlotFactsOf)
  .sort((a, b) => a.canonicalIndex - b.canonicalIndex);

const BEE_SHOP_ID = 'bee-and-fairy-shop';

const STANDARD_SLOTS: readonly ShopSlotFacts[] = CANONICAL_SLOTS.filter(({ shopId }) => shopId !== BEE_SHOP_ID);

const BEE_SHOP_SHELVES: readonly number[] = CANONICAL_SLOTS.filter(({ shopId }) => shopId === BEE_SHOP_ID).map(({ canonicalIndex }) => canonicalIndex);

const SHOP_IDS: readonly string[] = [...new Set(STANDARD_SLOTS.map((row) => row.shopId))];

const STANDARD_SHOP_SLOT_COUNT = STANDARD_SLOTS.length;

const SHOP_WORLD_LABELS: Readonly<Record<ShopWorld, string>> = {
  light: 'Light World',
  dark: 'Dark World',
};

export { BEE_SHOP_SHELVES, CANONICAL_SLOTS, SHOP_IDS, SHOP_WORLD_LABELS, STANDARD_SHOP_SLOT_COUNT, STANDARD_SLOTS };

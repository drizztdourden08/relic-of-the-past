/* @layer shared-game @kind logic */
import { itemKeyName } from '../../display-names/item-key-name';
import { contentOfStock } from '../../potion-price/content-of-stock';
import { CANONICAL_SLOTS } from '../../shops/shop-slot-facts';
import { all, helper } from '../rule-node-build';
import { onFootIn } from './on-foot-in';
import type { ShopBottleContent } from '../../shops/shop-price.type';
import type { ShopSlotFacts } from '../../shops/shop-slot.type';
import type { RuleNode } from '../rule-node.type';
import type { World } from '../../world.type';

const sells = ({ vanillaItem }: ShopSlotFacts, content: ShopBottleContent): boolean =>
  vanillaItem !== undefined && contentOfStock(itemKeyName(vanillaItem)) === content;

const shelfNodes = (world: World, content: ShopBottleContent): readonly RuleNode[] => {
  const { shops } = world.options;
  const shuffled = new Set(shops === undefined || shops.mode === 'vanilla' ? [] : shops.enabled);
  return CANONICAL_SLOTS
    .filter((slot) => sells(slot, content) && !shuffled.has(slot.canonicalIndex))
    .map((slot) => all(onFootIn(world, slot.region), helper('walletAtLeast', slot.price)));
};

export { shelfNodes };

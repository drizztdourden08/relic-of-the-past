/* @layer shared-game @kind constants */
import { CANONICAL_SLOTS } from '../../world/shops/shop-slot-facts';
import { MAX_SHOP_SLOT_DEPTH } from '../../world/shops/shop-slots';
import type { Flying } from '../../world/flying';
import type { ShopScope } from '../../world/shops/shop-scope.type';

const WIDEST_SHOP_SCOPE: ShopScope = {
  mode: 'custom',
  enabled: CANONICAL_SLOTS.map((_slot, index) => index),
  slotCount: CANONICAL_SLOTS.length,
  depth: MAX_SHOP_SLOT_DEPTH,
  seed: 'archipelago',
};

const WIDEST_FLYING: Flying = {
  bothWorlds: true, crossesOnceBeen: false, needsPearl: false, rabbitCalls: true,
  light: { landings: [], onlyBeen: false }, dark: { landings: [], onlyBeen: false },
};

export { WIDEST_FLYING, WIDEST_SHOP_SCOPE };

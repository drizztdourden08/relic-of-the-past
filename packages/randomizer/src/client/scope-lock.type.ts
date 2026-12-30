/* @layer bridge-wasm @kind types */
import type { ItemKey } from '../world/item-ids';
import type { LocationKey } from '../world/location-key';
import type { ShopScope } from '../world/shops/shop-scope.type';
import type { ShopPriceView } from '../world/shops/shop-price.type';
import type { MinigameItemKey } from './minigame-item-keys';
import type { WishPondRungKey } from './wish-pond-rung-keys';

interface ScopeFlags {
  keyDropShuffle: boolean;
  includeNpcChecks: boolean;
  shufflePrizes?: boolean;
  includeWorldItems: boolean;
  keptLocations?: ReadonlySet<LocationKey>;
  npcLockedLocations?: ReadonlySet<LocationKey>;
  worldLockedLocations?: ReadonlySet<LocationKey>;
  capacityLockedLocations?: ReadonlySet<LocationKey>;
  pondLockedItems?: ReadonlyMap<LocationKey, ItemKey>;
  capacityStartTiers?: ReadonlyMap<string, number>;
  shops: ShopScope;
  shopPrices: ShopPriceView;
  pondPrizeLocations?: readonly LocationKey[];
  wishPondRungs?: ReadonlyMap<LocationKey, WishPondRungKey>;
  minigameItems?: ReadonlyMap<LocationKey, MinigameItemKey>;
  pondPrizeSlots?: ReadonlySet<LocationKey>;
}

export type { ScopeFlags };

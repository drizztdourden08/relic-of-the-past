/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { ALL_SHOP_SLOT_LOCATIONS, itemKeyName, priceLabelOf } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import type { ShopOffer } from './check-sale.type';
import { isShelfInView } from './shelves/is-shelf-in-view';
import { shelfItemName } from './shelves/shelf-item-name';
import { shelfPosition } from './shelves/shelf-position';
import { shownShelves } from './shelves/shown-shelves';

const goodsOf = (check: CheckRecord, placement: Placement | null, sold: number): Pick<ShopOffer, 'steps' | 'item' | 'price'> => {
  const rows = [...ALL_SHOP_SLOT_LOCATIONS.values()].filter(({ slot, key }) =>
    slot.checkId === check.id && placement?.locations[key] !== undefined);
  const [vanilla] = check.vanillaItemIds;
  const rupees = priceLabelOf({ currency: 'rupees', amount: check.price ?? 0 });
  if (rows.length === 0) return { steps: 0, item: vanilla === undefined ? null : itemKeyName(vanilla), price: rupees };
  const row = rows.find(({ depthIndex }) => depthIndex === sold);
  const item = row && placement?.locations[row.key];
  if (!row || !placement || item === undefined) return { steps: rows.length, item: null, price: null };
  const price = placement.shopPrices[row.key];
  return { steps: rows.length, item: shelfItemName(item, check.id, placement), price: price ? priceLabelOf(price) : rupees };
};

const shopOffer = (core: DevCore, check: CheckRecord, placement: Placement | null): ShopOffer | null => {
  const slot = [...ALL_SHOP_SLOT_LOCATIONS.values()].find((row) => row.slot.checkId === check.id)?.slot;
  if (!slot || !check.shop) return null;
  const sold = Number(core.ccall('WasmGetShopSlotSold', 'number', ['number'], [slot.canonicalIndex]));
  const goods = goodsOf(check, placement, sold);
  const isShown = sold > 0 || shownShelves.has(check.id) || isShelfInView(core, check);
  return {
    shopId: check.shop.shopId,
    side: check.shop.position,
    sold,
    ...(isShown ? goods : { steps: goods.steps, item: null, price: null }),
    soldOut: goods.steps > 0 && sold >= goods.steps,
    position: shelfPosition(core, check),
  };
};

export { shopOffer };

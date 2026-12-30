/* @layer renderer-app @kind logic */
import { readLiveSprites } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { ALL_SHOP_SLOT_LOCATIONS, itemKeyName, priceLabelOf, seenItemAt } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import type { ShopOffer } from './check-sale.type';
import { SEAM_SPRITES } from './shop-offer.constants';

const shelfPosition = (core: DevCore, { shop, gameId }: CheckRecord): Point | null => {
  if (!shop) return null;
  const type = SEAM_SPRITES[shop.seam];
  return readLiveSprites(core).find((sprite) =>
    sprite.type === type && (shop.seam === 'bomb' || sprite.subtype === gameId.shopSeam?.subtype))?.world ?? null;
};

const goodsOf = (check: CheckRecord, placement: Placement | null, sold: number): Pick<ShopOffer, 'steps' | 'item' | 'price'> => {
  const rows = [...ALL_SHOP_SLOT_LOCATIONS.values()].filter(({ slot, key }) =>
    slot.checkId === check.id && placement?.locations[key] !== undefined);
  const [vanilla] = check.vanillaItemIds;
  const rupees = priceLabelOf({ currency: 'rupees', amount: check.price ?? 0 });
  if (rows.length === 0) return { steps: 0, item: vanilla === undefined ? null : itemKeyName(vanilla), price: rupees };
  const row = rows.find(({ depthIndex }) => depthIndex === sold);
  const item = row && placement ? seenItemAt(row.key, placement) : undefined;
  if (!row || item === undefined) return { steps: rows.length, item: null, price: null };
  const price = placement?.shopPrices[row.key];
  return { steps: rows.length, item: itemKeyName(item), price: price ? priceLabelOf(price) : rupees };
};

const shopOffer = (core: DevCore, check: CheckRecord, placement: Placement | null): ShopOffer | null => {
  const slot = [...ALL_SHOP_SLOT_LOCATIONS.values()].find((row) => row.slot.checkId === check.id)?.slot;
  if (!slot || !check.shop) return null;
  const sold = Number(core.ccall('WasmGetShopSlotSold', 'number', ['number'], [slot.canonicalIndex]));
  return {
    shopId: check.shop.shopId,
    side: check.shop.position,
    sold,
    ...goodsOf(check, placement, sold),
    position: shelfPosition(core, check),
  };
};

export { shopOffer };

/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { ALL_SHOP_SLOT_LOCATIONS, checkIdOfLocation, itemKeyName, priceLabelOf, virtualCheckIdOf } from '@rotp/randomizer';
import type { ItemKey, Placement, ShopSlotLocation } from '@rotp/randomizer';
import { shelfItemName } from '../shelves/shelf-item-name';
import { shownShelves } from '../shelves/shown-shelves';
import type { SeedShelf } from './seed-checks.type';

const soldOf = (core: DevCore, { slot }: ShopSlotLocation): number =>
  Number(core.ccall('WasmGetShopSlotSold', 'number', ['number'], [slot.canonicalIndex]));

const shelfOf = (core: DevCore, row: ShopSlotLocation, placement: Placement): SeedShelf => {
  const { locations, shopPrices } = placement;
  const item = locations[row.key];
  const price = shopPrices[row.key];
  const sold = soldOf(core, row);
  const bought = sold > row.depthIndex;
  const isSeen = bought || (sold === row.depthIndex && (sold > 0 || shownShelves.has(row.slot.checkId)));
  const nameOf = (key: ItemKey): string => (bought ? itemKeyName(key) : shelfItemName(key, row.slot.checkId, placement));
  const rupees = getCheck(row.slot.checkId).price ?? 0;
  return {
    shelfCheck: row.slot.checkId,
    place: row.depthIndex + 1,
    item: item === undefined || !isSeen ? null : nameOf(item),
    price: isSeen ? priceLabelOf(price ?? { currency: 'rupees', amount: rupees }) : null,
    bought,
    onSale: sold === row.depthIndex,
  };
};

const seedShelves = (core: DevCore, placement: Placement): ReadonlyMap<CheckId, SeedShelf> =>
  new Map([...ALL_SHOP_SLOT_LOCATIONS.values()]
    .filter(({ key }) => placement.locations[key] !== undefined)
    .map((row) => [checkIdOfLocation(row.key) ?? virtualCheckIdOf(row.key), shelfOf(core, row, placement)] as const));

export { seedShelves };

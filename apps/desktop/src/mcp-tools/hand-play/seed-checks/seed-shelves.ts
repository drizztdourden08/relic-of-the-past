/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { ALL_SHOP_SLOT_LOCATIONS, checkIdOfLocation, itemKeyName, priceLabelOf, seenItemAt, virtualCheckIdOf } from '@rotp/randomizer';
import type { ItemKey, Placement, ShopSlotLocation } from '@rotp/randomizer';
import { seenName } from '../shelves/seen-name';
import { shownShelves } from '../shelves/shown-shelves';
import type { SeedShelf } from './seed-checks.type';

const soldOf = (core: DevCore, { slot }: ShopSlotLocation): number =>
  Number(core.ccall('WasmGetShopSlotSold', 'number', ['number'], [slot.canonicalIndex]));

const nameOf = (item: ItemKey, bought: boolean): string => (bought ? itemKeyName(item) : seenName(item));

const shelfOf = (core: DevCore, row: ShopSlotLocation, placement: Placement): SeedShelf => {
  const { locations, shopPrices } = placement;
  const price = shopPrices[row.key];
  const sold = soldOf(core, row);
  const bought = sold > row.depthIndex;
  const item = bought ? locations[row.key] : seenItemAt(row.key, placement);
  const isSeen = bought || (sold === row.depthIndex && (sold > 0 || shownShelves.has(row.slot.checkId)));
  const rupees = getCheck(row.slot.checkId).price ?? 0;
  return {
    shelfCheck: row.slot.checkId,
    place: row.depthIndex + 1,
    item: item === undefined || !isSeen ? null : nameOf(item, bought),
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

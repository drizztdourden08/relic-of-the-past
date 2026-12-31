/* @layer shared-game @kind logic */
import { upgradeItemOfName } from '@rotp/game-data';
import { FAMILIES, maxTierOf, planOf, startTierOf } from '../world/capacity';
import type { CapacityFamily, FamilySetting } from '../world/capacity';
import { itemKeyName } from '../world/display-names/item-key-name';
import type { ItemKey } from '../world/item-ids';
import type { KeptHoldings, OwedItems } from './kept-items.type';
import { takeWithin } from './take-within';

const missingSteps = (copies: readonly ItemKey[], count: number, rung: number, { start, jumps }: { start: number; jumps: readonly number[] }): ItemKey[] => {
  let reached = start;
  const unreached = jumps.slice(0, count).filter((jump) => {
    reached += jump;
    return reached > rung;
  });
  return copies.slice(0, unreached.length);
};

const missingOfFamily = (family: CapacityFamily, setting: FamilySetting, { opened, others }: OwedItems, rung: number): ItemKey[] => {
  const all = [...others, ...opened];
  const start = startTierOf(family, setting);
  const copies = opened.filter((item) => item === family.progressiveItem);
  if (copies.length > 0) {
    const count = all.filter((item) => item === family.progressiveItem).length;
    return missingSteps(copies, count, rung, { start, jumps: planOf(family, setting).jumps });
  }
  const jumpOf = (item: ItemKey): number => {
    const upgrade = upgradeItemOfName(itemKeyName(item));
    return upgrade?.family === family.id ? upgrade.jump : 0;
  };
  const owed = Math.min(maxTierOf(family, setting), all.reduce((sum, item) => sum + jumpOf(item), start));
  return takeWithin(opened, owed - rung, jumpOf);
};

const missingCapacity = (owed: OwedItems, { capacityRungs }: KeptHoldings): ItemKey[] =>
  FAMILIES.flatMap((family) => missingOfFamily(family, owed.capacity[family.id], owed, capacityRungs[family.id]));

export { missingCapacity };

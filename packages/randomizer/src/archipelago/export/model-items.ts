/* @layer shared-game @kind logic */
import { isTrapItem } from '@rotp/game-data';
import { REPLACEMENT_FILLER } from '../../world/pool/balance-filler.constants';
import { USEFUL_ITEMS } from '../../world/pool/item-classes.constants';
import { isProgressionUnder } from '../../world/pool/progression-class';
import { familyOfDungeonItem, modeOfDungeonItem, staysInOwnDungeon } from '../../world/dungeon-items/dungeon-item-modes';
import { localItemsOf } from './local-items-of';
import { nonLocalItemsOf } from './non-local-items-of';
import { PINNED_SORT_BONUS } from './model-items.constants';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { ItemClass, ItemHalf, ItemHalfInput, WorldModel } from './export.type';

const countsOf = (items: readonly string[]): Record<string, number> => {
  const counts: Record<string, number> = {};
  for (const item of items) counts[item] = (counts[item] ?? 0) + 1;
  return counts;
};

const dungeonItemsOf = (fillWorld: FillWorld): WorldModel['dungeonItems'] => {
  const { pool, itemDungeon, dungeonItems: setting } = fillWorld;
  const rankOf = (item: ItemKey, pinned: boolean): number => {
    const kind = familyOfDungeonItem(item);
    const bonus = pinned ? PINNED_SORT_BONUS : 0;
    if (kind === 'bigKey') return 3 + bonus;
    return (kind === 'smallKey' ? 2 : 1) + bonus;
  };
  return [...pool.dungeonItems.values()].flat().map((item) => {
    const pinned = staysInOwnDungeon(modeOfDungeonItem(setting, item));
    return { item, dungeon: pinned ? itemDungeon.get(item) ?? null : null, rank: rankOf(item, pinned) };
  });
};

const commonestFiller = (filler: readonly string[]): string => {
  if (filler.length === 0) throw new Error('pool carries no filler');
  const counts = Object.entries(countsOf(filler.filter((item) => !isTrapItem(item))))
    .sort(([a, left], [b, right]) => right - left || a.localeCompare(b));
  return counts[0]?.[0] ?? REPLACEMENT_FILLER;
};

const forbiddenOf = (
  fillWorld: FillWorld, fillable: readonly LocationKey[], items: ReadonlySet<string>,
): Record<string, string[]> => {
  const forbidden: Record<string, string[]> = {};
  for (const key of fillable) {
    const allowed = fillWorld.world.getItemRule(key);
    const refused = [...items].filter((item) => !allowed(item as ItemKey)).sort();
    if (refused.length > 0) forbidden[key] = refused;
  }
  return forbidden;
};

const itemHalfOf = (input: ItemHalfInput): ItemHalf => {
  const { fillWorld, fillable, fixedProgression, read, locked } = input;
  const { pool } = fillWorld;
  const poolItems = [...pool.progression, ...pool.useful, ...pool.filler];
  const dungeonItems = dungeonItemsOf(fillWorld);
  const isProgression = isProgressionUnder(fillWorld.capacity, fillWorld.world.options.enemyNumbers);
  const classOf = (item: string): ItemClass => {
    if (fixedProgression.has(item) || isProgression(item as ItemKey)) return 'progression';
    if (read.has(item)) return 'progression_skip_balancing';
    if (isTrapItem(item)) return 'trap';
    return USEFUL_ITEMS.has(item as ItemKey) ? 'useful' : 'filler';
  };
  const every = new Set<string>([
    ...poolItems, ...dungeonItems.map((entry) => entry.item), ...fixedProgression, ...locked,
  ]);
  const placeable = new Set<string>([...poolItems, ...dungeonItems.map((entry) => entry.item)]);
  return {
    pool: countsOf(poolItems),
    dungeonItems,
    classes: Object.fromEntries([...every].sort().map((item) => [item, classOf(item)])),
    forbidden: forbiddenOf(fillWorld, fillable, placeable),
    localItems: localItemsOf(fillWorld, poolItems),
    nonLocalItems: nonLocalItemsOf(fillWorld, poolItems),
    fillerItem: commonestFiller(pool.filler),
  };
};

export { itemHalfOf };

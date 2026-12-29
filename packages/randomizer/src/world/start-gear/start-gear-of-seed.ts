/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { asHeartCap, STARTING_HEARTS } from '../difficulty/difficulty';
import { ITEM } from '../item-ids';
import { drawRange } from '../setting-pattern/draws/draw-range';
import { settingOfValues } from '../setting-pattern';
import { GEAR_BLOCK } from './gear-block.constants';
import { GEAR_BOTTLES, GEAR_ITEMS } from './gear-items.constants';
import { GEAR_FIELDS } from './gear-fields.constants';
import { levelGearOf } from './level-gear-of';
import { upgradeGearOf } from './upgrade-gear-of';
import type { PartialOptionValues } from '../options.type';
import type { Rng } from '../../rng';
import type { ItemKey } from '../item-ids';
import type { StartGear } from '../start-of-game';
import type { GearLevels, GearRange, GearRanges, GearWorld } from './gear-setting.type';

const levelsOf = (rngOf: (part: string) => Rng, ranges: GearRanges): GearLevels =>
  Object.fromEntries((Object.keys(ranges) as GearRange[]).map((id) =>
    [id, drawRange(rngOf(id), ranges[id], GEAR_FIELDS[id].step)])) as GearLevels;

const itemsOf = (rng: Rng, ticked: readonly string[], more: number): ItemKey[] => {
  const chosen = ticked.flatMap((id) => GEAR_ITEMS[id] ?? []);
  const rest = Object.values(GEAR_ITEMS).filter((item) => !chosen.includes(item));
  return more === 0 ? chosen : [...chosen, ...rng.shuffle(rest).slice(0, more)];
};

const bottlesOf = (rng: Rng, contents: readonly string[], count: number): ItemKey[] => {
  const ticked = contents.flatMap((id) => GEAR_BOTTLES[id] ?? []);
  return Array.from({ length: count }, () => ticked[rng.int(Math.max(1, ticked.length))] ?? ITEM.bottle);
};

const startGearOfSeed = (seed: string, values: PartialOptionValues, world: GearWorld): StartGear => {
  const rngOf = (part: string): Rng => createRng(`${seed}:gear:${part}`);
  const { items, contents, extra, ...ranges } = settingOfValues(GEAR_BLOCK, values).common;
  const levels = levelsOf(rngOf, ranges);
  const hearts = Math.min(levels.hearts, asHeartCap(world.difficulty.heartCap)) - STARTING_HEARTS;
  return {
    items: [
      ...itemsOf(rngOf('items'), items, levels.more),
      ...levelGearOf(levels, world),
      ...Array<ItemKey>(hearts).fill(ITEM.bossHeartContainer),
      ...bottlesOf(rngOf('contents'), contents, levels.bottles),
      ...upgradeGearOf(levels, world),
    ],
    bombs: levels.bombs,
    arrows: levels.arrows,
    rupees: levels.rupees,
    extra,
    from: 'file',
  };
};

export { startGearOfSeed };

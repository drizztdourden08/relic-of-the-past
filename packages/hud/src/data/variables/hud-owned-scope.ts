/* @layer shared-hud @kind logic */
import {
  BOTTLE_VARIABLES, CRYSTAL_VARIABLES, GEAR_VARIABLES, ITEM_VARIABLES, PENDANT_VARIABLES, SWORD_PART_VARIABLES,
} from './owned-variables.constants';
import type { HudOwnedSource } from './variables.type';

const hudOwnedScope = (owned: HudOwnedSource): Record<string, number> => {
  const { items, bottles, gear, pendants, crystals, fourSword } = owned;
  return Object.fromEntries([
    ...ITEM_VARIABLES.map(([name, slot]) => [name, items[slot] ?? 0] as const),
    ...GEAR_VARIABLES.map(([name, key]) => [name, gear[key]] as const),
    ...BOTTLE_VARIABLES.map((name, index) => [name, bottles[index] ?? 0] as const),
    ...PENDANT_VARIABLES.map(([name, bit]) => [name, (pendants & bit) === 0 ? 0 : 1] as const),
    ...CRYSTAL_VARIABLES.map((name, index) => [name, (crystals >> index) & 1] as const),
    ...SWORD_PART_VARIABLES.map(([name, bit]) => [name, (fourSword.parts & bit) === 0 ? 0 : 1] as const),
    ['in_four_sword', fourSword.isInside ? 1 : 0],
  ]);
};

export { hudOwnedScope };

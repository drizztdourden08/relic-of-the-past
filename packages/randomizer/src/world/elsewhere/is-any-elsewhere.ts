/* @layer shared-game @kind logic */
import { DUNGEON_ITEM_FAMILIES, DUNGEON_ITEM_OPTION_KEYS } from '../dungeon-items/dungeon-item-modes';
import type { PartialOptionValues } from '../options.type';

const isAnyElsewhere = (values: PartialOptionValues): boolean =>
  DUNGEON_ITEM_FAMILIES.some((family) => values[DUNGEON_ITEM_OPTION_KEYS[family]] === 'different_world');

export { isAnyElsewhere };

/* @layer renderer-components @kind logic */
import { ALL_SAVE_FIELDS, readField } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';
import {
  BOMBS_ID, BOMB_CAPACITY, BOMB_UPGRADES_ID, BOTTLE_FIELD_IDS, BOTTLE_INDEX_ID, EMPTY_BOTTLE, FILL_KEY, SPECIAL_VALUE, TAB_GROUPS,
} from '../ItemsTab.constants';
import type { FieldTarget } from '../ItemsTab.type';
import { bulkChange } from './bulk-change';
import { capacityOf } from './capacity-of';
import { fieldTarget } from './field-target';
import { valueOf } from './value-of';

const topTier = (block: Uint8Array, field: SaveField): number => {
  const tiers = (field.choices ?? []).map((choice) => choice.value).filter((value) => value < SPECIAL_VALUE);
  return tiers.length === 0 ? readField(block, field) : Math.max(...tiers);
};

const isTiered = (field: SaveField): boolean => (
  TAB_GROUPS.has(field.group) && field.kind === 'choice' && !BOTTLE_FIELD_IDS.includes(field.id)
);

/** Every item and piece of gear at its top tier, a full bomb bag, and an empty bottle in each bottle slot that has none. */
const fillChange = (block: Uint8Array): NewChange | null => bulkChange(block, FILL_KEY, [
  ...ALL_SAVE_FIELDS.filter(isTiered).map((field): FieldTarget => [field, topTier(block, field)]),
  ...BOTTLE_FIELD_IDS.flatMap((id) => (valueOf(block, id) === 0 ? fieldTarget(id, EMPTY_BOTTLE) : [])),
  ...(valueOf(block, BOTTLE_INDEX_ID) === 0 ? fieldTarget(BOTTLE_INDEX_ID, 1) : []),
  ...fieldTarget(BOMBS_ID, capacityOf(block, BOMB_CAPACITY, BOMB_UPGRADES_ID)),
]);

export { fillChange };

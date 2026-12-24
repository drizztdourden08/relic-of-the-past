/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS, writeField } from '@rotp/game-core';
import { applyWrites } from '../writers';
import { GEAR_GROUPS, SWORD_AND_SHIELD } from './presets.constants';
import { raiseField } from './raise-field';
import type { Loadout } from './preset.type';

const startingGear: Loadout = (scratch) => {
  for (const field of ALL_SAVE_FIELDS) {
    if (GEAR_GROUPS.includes(field.group) && field.locked !== true) applyWrites(scratch, writeField(scratch, field, 0));
  }
  if ('sets' in SWORD_AND_SHIELD) for (const [fieldId, value] of SWORD_AND_SHIELD.sets) raiseField(scratch, fieldId, value);
};

export { startingGear };

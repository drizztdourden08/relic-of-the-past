/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS, writeField } from '@rotp/game-core';
import { applyWrites } from '../writers';
import { grantItem } from './grant-item';
import { itemGrants } from './item-grants';
import { GEAR_GROUPS, SWORD_AND_SHIELD } from './presets.constants';
import { raiseField } from './raise-field';
import type { Loadout, LoadoutId } from './preset.type';

const everyItem: Loadout = (scratch) => {
  for (const itemId of itemGrants().keys()) grantItem(scratch, itemId);
};

const startingGear: Loadout = (scratch) => {
  for (const field of ALL_SAVE_FIELDS) {
    if (GEAR_GROUPS.includes(field.group) && field.locked !== true) applyWrites(scratch, writeField(scratch, field, 0));
  }
  if ('sets' in SWORD_AND_SHIELD) for (const [fieldId, value] of SWORD_AND_SHIELD.sets) raiseField(scratch, fieldId, value);
};

/**
 * The gear sets a preset can hand over without touching the story: every item at its best
 * tier, or only the sword and shield a run starts with.
 */
const LOADOUTS: Readonly<Record<LoadoutId, Loadout>> = { 'every-item': everyItem, 'starting-gear': startingGear };

export { LOADOUTS };

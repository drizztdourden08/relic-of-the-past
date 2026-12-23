/* @layer bridge-wasm @kind logic */
import { fieldById, readField, writeField } from '@rotp/game-core';
import { applyWrites } from '../writers';
import { grantDungeonItem } from './grant-dungeon-item';
import { grantHeart } from './grant-heart';
import { grantPrize } from './grant-prize';
import { itemGrants } from './item-grants';
import { BOTTLE_FIELD_IDS, BOTTLE_INDEX_ID } from './presets.constants';
import { raiseField } from './raise-field';
import type { Granter } from './preset.type';

const OTHER_GRANTERS: readonly Granter[] = [grantDungeonItem, grantPrize, grantHeart];

const fillBottle = (scratch: Uint8Array, contents: number): void => {
  const free = BOTTLE_FIELD_IDS.map(fieldById).find((field) => field !== null && readField(scratch, field) === 0);
  if (free === undefined || free === null) return;
  applyWrites(scratch, writeField(scratch, free, contents));
  raiseField(scratch, BOTTLE_INDEX_ID, 1);
};

/**
 * Writes one item into the working copy, the way picking it up leaves the file. Gear is
 * only raised, so a better sword stays. An item the file has no byte for writes nothing.
 */
const grantItem: Granter = (scratch, itemId) => {
  const grant = itemGrants().get(itemId);
  if (grant === undefined) {
    for (const granter of OTHER_GRANTERS) granter(scratch, itemId);
    return;
  }
  if ('bottle' in grant) fillBottle(scratch, grant.bottle);
  else for (const [fieldId, value] of grant.sets) raiseField(scratch, fieldId, value);
};

export { grantItem };

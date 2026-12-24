/* @layer bridge-wasm @kind logic */
import { getDungeon } from '@rotp/game-data';
import type { CheckRecord, ItemId } from '@rotp/game-data';
import { dungeonPartFieldId } from '../writers';
import { grantItem } from './grant-item';
import { CHEST_PARTS } from './presets.constants';
import { raiseField } from './raise-field';

const grantCheckItem = (scratch: Uint8Array, { dungeonId }: CheckRecord, itemId: ItemId): void => {
  const part = CHEST_PARTS[itemId];
  if (part === undefined || dungeonId === undefined) {
    grantItem(scratch, itemId);
    return;
  }
  const fieldId = dungeonPartFieldId(getDungeon(dungeonId), part);
  if (fieldId !== null) raiseField(scratch, fieldId, 1);
};

export { grantCheckItem };

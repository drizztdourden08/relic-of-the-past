/* @layer bridge-wasm @kind logic */
import { fieldById, writeField } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { applyWrites } from './apply-writes';
import { dungeonPartFieldId } from './dungeon-part-field-id';
import type { DungeonPartField } from './write-plan.type';
import { DUNGEON_PARTS, PALACE_STEP } from './writers.constants';

const fieldIdsOf = (dungeon: DungeonRecord, part: DungeonPartField, held: boolean): Set<string | null> => {
  const { palaceIndex = 0 } = dungeon.gameId;
  const live = dungeonPartFieldId(dungeon, part);
  return new Set(held ? [live] : [live, `dungeon.${palaceIndex / PALACE_STEP}.${part}`]);
};

const markDungeonParts = (scratch: Uint8Array, dungeon: DungeonRecord, held: boolean): void => {
  for (const [slot, part] of DUNGEON_PARTS) {
    if (dungeon.items[slot] === null) continue;
    for (const fieldId of fieldIdsOf(dungeon, part, held)) {
      const field = fieldId === null ? null : fieldById(fieldId);
      if (field !== null) applyWrites(scratch, writeField(scratch, field, held ? 1 : 0));
    }
  }
};

export { markDungeonParts };

/* @layer renderer-components @kind logic */
import { fieldById, writeField } from '@rotp/game-core';
import type { ChangeRequest, SaveField } from '@rotp/game-core';
import { diffWrites } from '@rotp/navigation';
import type { DungeonPart, DungeonRowModel } from '../DungeonsTab.type';
import { dungeonFieldId } from './dungeon-field-id';

const fieldsOf = (rows: readonly DungeonRowModel[], parts: readonly DungeonPart[]): SaveField[] => rows.flatMap(({ dungeon }) => (
  parts.flatMap((part) => {
    const id = dungeonFieldId(dungeon, part);
    const field = id === null ? null : fieldById(id);
    return field === null || field.locked === true ? [] : [field];
  })
));

const partsChange = (block: Uint8Array, rows: readonly DungeonRowModel[], parts: readonly DungeonPart[], labelKey: string): ChangeRequest | null => {
  const scratch = block.slice();
  for (const field of fieldsOf(rows, parts)) {
    for (const { offset, after } of writeField(scratch, field, 1)) scratch[offset] = after;
  }
  const writes = diffWrites(block, scratch);
  return writes.length === 0 ? null : { cause: 'bulk', labelKey, writes };
};

export { partsChange };

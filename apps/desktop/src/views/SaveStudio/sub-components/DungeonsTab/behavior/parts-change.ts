/* @layer renderer-components @kind logic */
import { fieldById, writeField } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';
import type { DungeonPart, DungeonRowModel } from '../DungeonsTab.type';
import { dungeonFieldId } from './dungeon-field-id';

const fieldsOf = (rows: readonly DungeonRowModel[], parts: readonly DungeonPart[]): SaveField[] => rows.flatMap(({ dungeon }) => (
  parts.flatMap((part) => {
    const id = dungeonFieldId(dungeon, part);
    const field = id === null ? null : fieldById(id);
    return field === null || field.locked === true ? [] : [field];
  })
));

/** One change that gives every listed dungeon the parts named; null when each already holds them. */
const partsChange = (block: Uint8Array, rows: readonly DungeonRowModel[], parts: readonly DungeonPart[], labelKey: string): NewChange | null => {
  const scratch = block.slice();
  for (const field of fieldsOf(rows, parts)) {
    for (const { offset, after } of writeField(scratch, field, 1)) scratch[offset] = after;
  }
  const writes = [...scratch].flatMap((after, offset) => (after === block[offset] ? [] : [{ offset, after }]));
  return writes.length === 0 ? null : { cause: 'bulk', labelKey, writes };
};

export { partsChange };

/* @layer renderer-components @kind logic */
import { fieldChange, fieldWidth, fieldsAtOffset, readField } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';

const locked = (field: SaveField): boolean => (
  Array.from({ length: fieldWidth(field) }, (_, at) => field.offset + at).some((offset) => fieldsAtOffset(offset).some((held) => held.locked === true))
);

/**
 * The change that gives a line a new value, as one entry of the log: a word is written whole, so one undo takes it back.
 * A locked byte and the value already held give no change.
 */
const flagChange = (block: Uint8Array, field: SaveField, value: number, labelKey: string, bit?: string): NewChange | null => {
  if (locked(field) || readField(block, field) === value) return null;
  const change = fieldChange(block, field, value, labelKey);
  return bit === undefined ? change : { ...change, labelArgs: { ...change.labelArgs, bit } };
};

export { flagChange };

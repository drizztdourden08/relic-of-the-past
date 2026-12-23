/* @layer renderer-components @kind logic */
import { fieldChange, fieldWidth, fieldsAtOffset, readField } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';

const locked = (field: SaveField): boolean => (
  Array.from({ length: fieldWidth(field) }, (_, at) => field.offset + at).some((offset) => fieldsAtOffset(offset).some((held) => held.locked === true))
);

const flagChange = (block: Uint8Array, field: SaveField, value: number, labelKey: string, bit?: string): NewChange | null => {
  if (locked(field) || readField(block, field) === value) return null;
  const change = fieldChange(block, field, value, labelKey);
  return bit === undefined ? change : { ...change, labelArgs: { ...change.labelArgs, bit } };
};

export { flagChange };

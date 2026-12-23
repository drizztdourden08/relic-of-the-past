/* @layer renderer-components @kind logic */
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import type { NewChange } from '@rotp/game-core';

/** The change that sets one field by id; null when the field is unknown or already holds the value. */
const setField = (block: Uint8Array, fieldId: string, value: number): NewChange | null => {
  const field = fieldById(fieldId);
  if (field === null || readField(block, field) === value) return null;
  return fieldChange(block, field, value);
};

export { setField };

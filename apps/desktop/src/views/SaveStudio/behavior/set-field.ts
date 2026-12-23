/* @layer renderer-components @kind logic */
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import type { ChangeRequest } from '@rotp/game-core';

const setField = (block: Uint8Array, fieldId: string, value: number): ChangeRequest | null => {
  const field = fieldById(fieldId);
  if (field === null || readField(block, field) === value) return null;
  return fieldChange(block, field, value);
};

export { setField };

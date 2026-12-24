/* @layer bridge-wasm @kind logic */
import { fieldById, readField, writeField } from '@rotp/game-core';
import { applyWrites } from '../writers';

const raiseField = (scratch: Uint8Array, fieldId: string, value: number): void => {
  const field = fieldById(fieldId);
  if (field === null || readField(scratch, field) >= value) return;
  applyWrites(scratch, writeField(scratch, field, value));
};

export { raiseField };

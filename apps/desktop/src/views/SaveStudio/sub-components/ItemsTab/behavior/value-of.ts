/* @layer renderer-components @kind logic */
import { fieldById, readField } from '@rotp/game-core';

const valueOf = (block: Uint8Array, fieldId: string): number => {
  const field = fieldById(fieldId);
  return field === null ? 0 : readField(block, field);
};

export { valueOf };

/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';

/** The whole byte a field lives in, for the bytes the pause menu reads as bit sets. */
const byteOf = (block: Uint8Array, fieldId: string): number => {
  const field = fieldById(fieldId);
  return field === null ? 0 : block[field.offset] ?? 0;
};

export { byteOf };

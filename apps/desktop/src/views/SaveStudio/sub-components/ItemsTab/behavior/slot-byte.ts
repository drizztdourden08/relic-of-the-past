/* @layer renderer-components @kind logic */
import { slotOffset } from '@rotp/game-core';

/** The byte behind a slot of the cheat console's numbering, read from a save block. */
const slotByte = (block: Uint8Array, slot: number): number => {
  const offset = slotOffset(slot);
  return offset === null ? 0 : block[offset] ?? 0;
};

export { slotByte };

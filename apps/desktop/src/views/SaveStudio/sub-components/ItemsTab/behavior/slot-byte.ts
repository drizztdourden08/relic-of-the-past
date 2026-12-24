/* @layer renderer-components @kind logic */
import { slotOffset } from '@rotp/game-core';

const slotByte = (block: Uint8Array, slot: number): number => {
  const offset = slotOffset(slot);
  return offset === null ? 0 : block[offset] ?? 0;
};

export { slotByte };

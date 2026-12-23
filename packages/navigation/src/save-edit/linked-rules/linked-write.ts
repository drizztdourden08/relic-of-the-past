/* @layer bridge-wasm @kind logic */
import type { ByteWrite } from '@rotp/game-core';

/** A linked write of one byte, or nothing when the edit wrote that byte itself or it already holds the value. */
const linkedWrite = (block: Uint8Array, writes: readonly ByteWrite[], offset: number, after: number): ByteWrite[] => {
  const before = block[offset];
  if (before === undefined || before === after || writes.some((write) => write.offset === offset)) return [];
  return [{ offset, before, after }];
};

export { linkedWrite };

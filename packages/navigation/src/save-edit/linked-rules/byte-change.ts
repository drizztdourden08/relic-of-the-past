/* @layer bridge-wasm @kind logic */
import type { ByteWrite } from '@rotp/game-core';
import type { ByteChange } from './linked-rule.type';

const byteChange = (block: Uint8Array, writes: readonly ByteWrite[], offset: number): ByteChange => {
  const after = block[offset] ?? 0;
  return { before: writes.find((write) => write.offset === offset)?.before ?? after, after };
};

export { byteChange };

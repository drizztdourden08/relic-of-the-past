/* @layer bridge-wasm @kind logic */
import type { DungeonSave } from './dungeon-notices.type';

const blockDungeonSave = (block: Uint8Array): DungeonSave => ({
  byteAt: (offset) => block[offset] ?? 0,
  live: null,
});

export { blockDungeonSave };

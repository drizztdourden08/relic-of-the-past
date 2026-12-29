/* @layer bridge-wasm @kind logic */
import type { MazeFieldEntry } from './maze-field.type';
import { ENTRY_BYTES } from './encode-maze-entries.constants';

const encodeMazeEntries = (entries: readonly MazeFieldEntry[]): Uint8Array => {
  const bytes = new Uint8Array(entries.length * ENTRY_BYTES);
  const view = new DataView(bytes.buffer);
  entries.forEach(({ tile, value }, at) => {
    view.setUint16(at * ENTRY_BYTES, tile, true);
    view.setUint16(at * ENTRY_BYTES + 2, value, true);
  });
  return bytes;
};

export { encodeMazeEntries };

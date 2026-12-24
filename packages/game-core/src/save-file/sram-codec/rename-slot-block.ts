/* @layer bridge-wasm @kind logic */
import { encodePlayerName } from '../encode-player-name';
import { NAME_OFFSET } from '../offline-player-name.constants';
import { fixBlockChecksum } from './fix-block-checksum';

const renameSlotBlock = (block: Uint8Array, name: string): Uint8Array | null => {
  const words = encodePlayerName(name);
  if (words === null) return null;
  const renamed = block.slice();
  const view = new DataView(renamed.buffer);
  words.forEach((word, index) => view.setUint16(NAME_OFFSET + index * 2, word, true));
  fixBlockChecksum(renamed);
  return renamed;
};

export { renameSlotBlock };

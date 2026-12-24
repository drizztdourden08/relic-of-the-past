/* @layer bridge-wasm @kind logic */
import { encodePlayerName } from '../encode-player-name';
import { NAME_OFFSET } from '../offline-player-name.constants';
import { SLOT_BYTES } from '../sram-slots';
import { fixBlockChecksum } from './fix-block-checksum';
import { NEW_FILE_BYTES, NEW_FILE_WORDS } from './new-file.constants';
import { FILE_MARKER, MARKER_OFFSET } from './sram-codec.constants';

const newFileBlock = (name: string): Uint8Array | null => {
  const words = encodePlayerName(name);
  if (words === null) return null;
  const block = new Uint8Array(SLOT_BYTES);
  const view = new DataView(block.buffer);
  words.forEach((word, index) => view.setUint16(NAME_OFFSET + index * 2, word, true));
  view.setUint16(MARKER_OFFSET, FILE_MARKER, true);
  for (const [offset, value] of NEW_FILE_WORDS) view.setUint16(offset, value, true);
  for (const [offset, value] of NEW_FILE_BYTES) block[offset] = value;
  fixBlockChecksum(block);
  return block;
};

export { newFileBlock };

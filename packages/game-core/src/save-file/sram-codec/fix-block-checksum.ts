/* @layer bridge-wasm @kind logic */
import { SLOT_BYTES, SLOT_WORDS, VALID_CHECKSUM } from '../sram-slots';
import { CHECKSUM_OFFSET } from './sram-codec.constants';

const fixBlockChecksum = (block: Uint8Array): void => {
  const view = new DataView(block.buffer, block.byteOffset, SLOT_BYTES);
  let sum = 0;
  for (let word = 0; word < SLOT_WORDS - 1; word += 1) sum = (sum + view.getUint16(word * 2, true)) & 0xffff;
  view.setUint16(CHECKSUM_OFFSET, (VALID_CHECKSUM - sum) & 0xffff, true);
};

export { fixBlockChecksum };

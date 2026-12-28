/* @layer shared-run @kind logic */
import { BLOCK_BYTES, LENGTH_BYTES } from './sha256.constants';

const sha256Padded = (text: string): DataView => {
  const bytes = new TextEncoder().encode(text);
  const total = Math.ceil((bytes.length + 1 + LENGTH_BYTES) / BLOCK_BYTES) * BLOCK_BYTES;
  const padded = new Uint8Array(total);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  const bits = bytes.length * 8;
  view.setUint32(total - 8, Math.floor(bits / 2 ** 32));
  view.setUint32(total - 4, bits >>> 0);
  return view;
};

export { sha256Padded };

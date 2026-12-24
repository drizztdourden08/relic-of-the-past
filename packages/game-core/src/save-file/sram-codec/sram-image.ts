/* @layer bridge-wasm @kind logic */
import { SRAM_BYTES } from '../sram-slots';

const sramImage = (sram: Uint8Array): Uint8Array => {
  if (sram.length >= SRAM_BYTES) return sram.slice();
  const image = new Uint8Array(SRAM_BYTES);
  image.set(sram);
  return image;
};

export { sramImage };

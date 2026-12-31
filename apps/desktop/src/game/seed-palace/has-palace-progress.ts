/* @layer renderer-lib @kind logic */
import { PALACE_BLOCK } from './seed-palace.constants';

const hasPalaceProgress = (sram: ArrayBuffer | null): boolean => {
  const { at, bytes, slots, mark } = PALACE_BLOCK;
  if (sram === null || sram.byteLength < at + bytes * slots) return false;
  const view = new DataView(sram);
  return Array.from({ length: slots }, (_block, slot) => at + slot * bytes).some((block) =>
    view.getUint16(block, true) === mark && new Uint8Array(sram, block + 2, bytes - 2).some((byte) => byte !== 0));
};

export { hasPalaceProgress };

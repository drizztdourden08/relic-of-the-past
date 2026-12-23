/* @layer bridge-wasm @kind logic */
import { copySlotBetween } from './copy-slot-between';
import type { SramSlot } from './sram-codec.type';

const copySlot = (sram: Uint8Array, from: SramSlot, to: SramSlot): Uint8Array | null => copySlotBetween(sram, from, sram, to);

export { copySlot };

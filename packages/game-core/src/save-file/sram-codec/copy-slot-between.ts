/* @layer bridge-wasm @kind logic */
import { BANK_BASE, BANK_STRIDE } from './sram-codec.constants';
import { readSlotBlock } from './read-slot-block';
import { writeSlotBlock } from './write-slot-block';
import type { SramSlot } from './sram-codec.type';

const bankTailOf = (sram: Uint8Array, slot: SramSlot): Uint8Array => {
  const tail = new Uint8Array(BANK_STRIDE);
  tail.set(sram.subarray(BANK_BASE + slot * BANK_STRIDE, BANK_BASE + (slot + 1) * BANK_STRIDE));
  return tail;
};

const copySlotBetween = (source: Uint8Array, from: SramSlot, target: Uint8Array, to: SramSlot): Uint8Array | null => {
  const block = readSlotBlock(source, from);
  if (block === null) return null;
  const tail = bankTailOf(source, from);
  const next = writeSlotBlock(target, to, block);
  next.set(tail, BANK_BASE + to * BANK_STRIDE);
  return next;
};

export { copySlotBetween };

/* @layer renderer-components @kind logic */
import { copySlotBetween, eraseSlot, newFileBlock, readSlotBlock, renameSlotBlock, slotStatus, writeSlotBlock } from '@rotp/game-core';
import type { ByteWrite, SramSlot } from '@rotp/game-core';
import type { SramChange } from '../SaveStudio.type';

const holdsFile = (sram: Uint8Array, slot: SramSlot): boolean => {
  const status = slotStatus(sram, slot);
  return status === 'valid' || status === 'mirror-only';
};

const create = (slot: SramSlot, name: string): SramChange => (current) => {
  if (slotStatus(current, slot) !== 'empty') return null;
  const block = newFileBlock(name);
  return block === null ? null : writeSlotBlock(eraseSlot(current, slot), slot, block);
};

const rename = (slot: SramSlot, name: string): SramChange => (current) => {
  const block = holdsFile(current, slot) ? readSlotBlock(current, slot) : null;
  const renamed = block === null ? null : renameSlotBlock(block, name);
  return renamed === null ? null : writeSlotBlock(current, slot, renamed);
};

const copy = (source: Uint8Array | null, from: SramSlot, to: SramSlot): SramChange => (current) => {
  const origin = source ?? current;
  return holdsFile(origin, from) ? copySlotBetween(origin, from, current, to) : null;
};

const erase = (slot: SramSlot): SramChange => (current) => eraseSlot(current, slot);

const patch = (slot: SramSlot, writes: readonly ByteWrite[]): SramChange => (current) => {
  const block = holdsFile(current, slot) ? readSlotBlock(current, slot) : null;
  if (block === null) return null;
  writes.forEach(({ offset, after }) => { if (offset < block.length) block[offset] = after; });
  return writeSlotBlock(current, slot, block);
};

const slotChanges = { copy, create, erase, holdsFile, patch, rename };

export { slotChanges };

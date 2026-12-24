/* @layer renderer-components @kind logic */
import { SRAM_BYTES, SRAM_SLOTS, fieldById, mirrorMatches, offlinePlayerName, readField, readSlotBlock, slotStatus } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';
import { CAPACITY_FIELD_ID, HEART_UNITS, RUPEES_FIELD_ID } from '../SaveStudio.constants';
import type { SlotEntry, SlotFacts } from '../SaveStudio.type';

const valueOf = (block: Uint8Array, id: string): number => {
  const field = fieldById(id);
  return field === null ? 0 : readField(block, field);
};

const factsOf = (block: Uint8Array): SlotFacts => ({
  hearts: Math.floor(valueOf(block, CAPACITY_FIELD_ID) / HEART_UNITS),
  rupees: valueOf(block, RUPEES_FIELD_ID),
});

const slotEntry = (sram: Uint8Array, slot: SramSlot): SlotEntry => {
  const status = slotStatus(sram, slot);
  const block = status === 'valid' || status === 'mirror-only' ? readSlotBlock(sram, slot) : null;
  return {
    slot,
    status,
    name: block === null ? null : offlinePlayerName(sram, slot),
    facts: block === null ? null : factsOf(block),
    mirrorMatches: mirrorMatches(sram, slot),
  };
};

const readProfileSlots = (sram: Uint8Array | null): SlotEntry[] => {
  const image = sram ?? new Uint8Array(SRAM_BYTES);
  return SRAM_SLOTS.map((slot) => slotEntry(image, slot));
};

export { readProfileSlots };

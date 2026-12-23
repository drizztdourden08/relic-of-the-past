/* @layer renderer-components @kind logic */
import { SRAM_BYTES, SRAM_SLOTS, mirrorMatches, offlinePlayerName, readSlotBlock, slotStatus } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';
import { BYTE_BITS, HEARTS_OFFSET, HEART_UNITS, RUPEES_OFFSET } from '../SaveStudio.constants';
import type { SlotEntry, SlotFacts } from '../SaveStudio.type';

const factsOf = (block: Uint8Array): SlotFacts => ({
  hearts: Math.floor((block[HEARTS_OFFSET] ?? 0) / HEART_UNITS),
  rupees: (block[RUPEES_OFFSET] ?? 0) | ((block[RUPEES_OFFSET + 1] ?? 0) << BYTE_BITS),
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

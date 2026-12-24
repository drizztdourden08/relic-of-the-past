/* @layer renderer-components @kind logic */
import { SRAM_SLOTS } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';

const slotOfValue = (value: string): SramSlot | null => SRAM_SLOTS.find((slot) => String(slot) === value) ?? null;

export { slotOfValue };

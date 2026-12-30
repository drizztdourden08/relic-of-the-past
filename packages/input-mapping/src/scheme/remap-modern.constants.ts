/* @layer shared-input @kind constants */
import type { SlotAssignment } from '@rotp/game-data';
import { SNES_BUTTON_BITS } from '@rotp/game-data';

const BIT = {
  A: 1 << SNES_BUTTON_BITS.A,
  B: 1 << SNES_BUTTON_BITS.B,
  X: 1 << SNES_BUTTON_BITS.X,
  Y: 1 << SNES_BUTTON_BITS.Y,
  Start: 1 << SNES_BUTTON_BITS.Start,
} as const;

const ROLE_BITS: Readonly<Partial<Record<SlotAssignment['kind'], number>>> = { sword: BIT.B, action: BIT.A, map: BIT.X };

export { BIT, ROLE_BITS };

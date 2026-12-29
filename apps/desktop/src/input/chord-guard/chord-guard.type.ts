/* @layer renderer-lib @kind types */
import type { SlotIndex } from '@rotp/game-data';

interface ChordGuardState {
  until: number;
  since: number | null;
  isChord: boolean;
  isSpent: boolean;
  slots: readonly SlotIndex[];
  tapUntil: number;
}

export type { ChordGuardState };

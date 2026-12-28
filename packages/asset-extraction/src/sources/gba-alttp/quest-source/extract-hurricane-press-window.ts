/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  HIGH_WORD_SHIFT, HURRICANE_PRESS_WINDOW_BIAS, HURRICANE_PRESS_WINDOW_SPAN, STEP_FRACTION, STEP_SHIFT, WORD_MASK,
} from './hurricane-spin.constants';

const extractHurricanePressWindow = (rom: GbaRomReader): { firstStep: number; lastStep: number } => {
  const below = (WORD_MASK + 1 - (rom.romUint32(HURRICANE_PRESS_WINDOW_BIAS) & WORD_MASK)) & WORD_MASK;
  const span = rom.romUint32(HURRICANE_PRESS_WINDOW_SPAN) >>> HIGH_WORD_SHIFT;
  return {
    firstStep: (below + STEP_FRACTION) >>> STEP_SHIFT,
    lastStep: (below + span) >>> STEP_SHIFT,
  };
};

export { extractHurricanePressWindow };

/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  THUMB_OPCODE_SHIFT, THUMB_SHIFT_AMOUNT_MASK, THUMB_SHIFT_AMOUNT_SHIFT, THUMB_SHIFT_LEFT,
} from './quest-source.constants';

const thumbShiftAmount = (rom: GbaRomReader, address: number): number => {
  const word = rom.romWord(address);
  if (word >>> THUMB_OPCODE_SHIFT !== THUMB_SHIFT_LEFT) {
    throw new Error(`Unexpected instruction 0x${word.toString(16)} at 0x${address.toString(16)}`);
  }
  return (word >>> THUMB_SHIFT_AMOUNT_SHIFT) & THUMB_SHIFT_AMOUNT_MASK;
};

export { thumbShiftAmount };

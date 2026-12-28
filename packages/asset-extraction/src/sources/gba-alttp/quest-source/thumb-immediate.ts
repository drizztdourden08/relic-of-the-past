/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { THUMB_IMMEDIATE_MASK, THUMB_OPCODE_SHIFT } from './quest-source.constants';

const thumbImmediate = (rom: GbaRomReader, address: number, opcode: number): number => {
  const word = rom.romWord(address);
  if (word >>> THUMB_OPCODE_SHIFT !== opcode) {
    throw new Error(`Unexpected instruction 0x${word.toString(16)} at 0x${address.toString(16)}`);
  }
  return word & THUMB_IMMEDIATE_MASK;
};

export { thumbImmediate };

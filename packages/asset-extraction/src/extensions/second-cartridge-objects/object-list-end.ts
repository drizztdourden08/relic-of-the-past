/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { DOOR_SECTION, LIST_END, MAX_LIST_BYTES, OBJECT_BYTES, WORD_BYTES } from './second-cartridge-objects.constants';

const objectListEnd = (rom: GbaRomReader, start: number): number => {
  let at = start;
  let step = OBJECT_BYTES;
  while (at - start < MAX_LIST_BYTES) {
    const word = rom.romWord(at);
    if (word === LIST_END) return at + WORD_BYTES;
    if (word === DOOR_SECTION) step = WORD_BYTES;
    at += word === DOOR_SECTION ? WORD_BYTES : step;
  }
  throw new Error(`Object list at 0x${start.toString(16)} has no end marker`);
};

export { objectListEnd };

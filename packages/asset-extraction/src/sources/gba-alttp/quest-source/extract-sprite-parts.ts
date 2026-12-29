/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  SPRITE_PART_BIG, SPRITE_PART_BYTES, SPRITE_PART_CHAR_OFFSET, SPRITE_PART_SIZE_OFFSET,
} from './quest-source.constants';
import type { GbaSpritePart } from './quest-source.type';
import { snesSpriteChar } from './snes-sprite-char';

const signedWord = (value: number): number => (value << 16) >> 16;

const extractSpriteParts = (rom: GbaRomReader, table: number, count: number): GbaSpritePart[] =>
  Array.from({ length: count }, (_, part) => {
    const address = table + part * SPRITE_PART_BYTES;
    const size = rom.romByte(address + SPRITE_PART_SIZE_OFFSET);
    if (size !== 0 && size !== SPRITE_PART_BIG) throw new Error(`Unexpected sprite part size at 0x${address.toString(16)}`);
    return {
      x: signedWord(rom.romWord(address)),
      y: signedWord(rom.romWord(address + 2)),
      charFlags: snesSpriteChar(rom.romWord(address + SPRITE_PART_CHAR_OFFSET)),
      size,
    };
  });

export { extractSpriteParts };

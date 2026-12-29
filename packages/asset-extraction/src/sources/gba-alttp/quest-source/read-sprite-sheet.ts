/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { POINTER_BYTES, SHEET_BYTES, SPRITE_SHEET_POINTER_TABLE } from '../graphics-source/graphics-source.constants';

const readSpriteSheet = (rom: GbaRomReader, id: number): Uint8Array => {
  const address = rom.romUint32(SPRITE_SHEET_POINTER_TABLE + id * POINTER_BYTES);
  const packed = decompressGbaLz77(rom, gbaAddressToOffset(address)).data;
  if (packed.length < SHEET_BYTES) throw new Error(`Sprite sheet ${id} at 0x${address.toString(16)} is shorter than 64 tiles`);
  return packed;
};

export { readSpriteSheet };

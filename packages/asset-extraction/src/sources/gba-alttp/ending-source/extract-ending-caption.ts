/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { captionTileToSnes } from './caption-tile-to-snes';
import { CAPTION_BLANK, CAPTION_CLEAR_HEADER, CAPTION_END, ENDING_CAPTION_POINTERS } from './ending-source.constants';

const wordAt = (rom: GbaRomReader, address: number): number => rom.romSlice(address, 2).readUInt16LE(0);

const stripeBytes = (rom: GbaRomReader, address: number): number[] => {
  const position = wordAt(rom, address);
  const length = wordAt(rom, address + 2);
  const count = (length + 1) >> 1;
  const tiles = Array.from({ length: count }, (_, index) => captionTileToSnes(wordAt(rom, address + 4 + index * 2)));
  return [position >> 8, position & 0xff, length >> 8, length & 0xff, ...tiles.flatMap(tile => [tile & 0xff, tile >> 8])];
};

const extractEndingCaption = (rom: GbaRomReader, scene: number): Buffer => {
  const bytes = [...CAPTION_CLEAR_HEADER, CAPTION_BLANK & 0xff, CAPTION_BLANK >> 8];
  let address = rom.romSlice(ENDING_CAPTION_POINTERS + scene * 4, 4).readUInt32LE(0);
  while (wordAt(rom, address) !== CAPTION_END) {
    const stripe = stripeBytes(rom, address);
    bytes.push(...stripe);
    address += stripe.length;
  }
  return Buffer.from(bytes);
};

export { extractEndingCaption };

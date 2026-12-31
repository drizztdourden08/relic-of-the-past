/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { readTitleLogo } from './read-title-logo';
import { readTitlePieces } from './read-title-pieces';
import { readTitleTiles } from './read-title-tiles';
import { MAKERS_LINE, PRESS_START, ROW_BYTES, SWORD, TITLE_COLOUR_ROWS, TITLE_SPRITE_TILES } from './title-source.constants';

const extractTitleRecord = (rom: GbaRomReader): Buffer => {
  const sprites = decompressGbaLz77(rom, gbaAddressToOffset(TITLE_SPRITE_TILES)).data;
  const { cells, tiles } = readTitleLogo(rom);
  return Buffer.concat([
    ...TITLE_COLOUR_ROWS.map((address) => rom.romSlice(address, ROW_BYTES)),
    cells,
    ...readTitlePieces(sprites, SWORD),
    ...readTitlePieces(sprites, PRESS_START),
    ...readTitleTiles(sprites, MAKERS_LINE),
    ...tiles,
  ]);
};

export { extractTitleRecord };

/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { fourColourTile } from '../menu-parts-source';
import { EMPTY_TILES, MENU_LANGUAGES, NO_TILE, SHEET_TILES } from './menu-words-source.constants';
import type { MenuLanguage } from './menu-words-source.type';
import { readMenuWords } from './read-menu-words';

const recordOf = (rom: GbaRomReader, language: MenuLanguage): Buffer => {
  const sheets = language.sheets.map((address) => decompressGbaLz77(rom, gbaAddressToOffset(address)).data);
  const words = readMenuWords(rom, language);
  const drawn = [...new Set(words)].filter((tile) => tile >= 0 && !EMPTY_TILES.includes(tile));
  const cells = Buffer.alloc(words.length * 2);
  words.forEach((tile, at) => {
    const place = drawn.indexOf(tile);
    cells.writeUInt16LE(place < 0 ? NO_TILE : place, at * 2);
  });
  return Buffer.concat([
    cells,
    ...drawn.map((tile) => fourColourTile(sheets[Math.floor(tile / SHEET_TILES)] ?? new Uint8Array(), tile % SHEET_TILES)),
  ]);
};

const extractMenuWordsRecord = (rom: GbaRomReader): Buffer[] => MENU_LANGUAGES.map((language) => recordOf(rom, language));

export { extractMenuWordsRecord };

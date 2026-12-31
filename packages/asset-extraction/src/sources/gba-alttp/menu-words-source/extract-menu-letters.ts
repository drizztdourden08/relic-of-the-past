/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { decodeGbaPacked4bppTile } from '../../../graphics/gba-native';
import { paintIndexedTile } from '../../../graphics/paint-indexed-tile';
import { snesToRgba } from '../../../graphics/palette';
import type { SpriteBuffer } from '../../../item-sprites/extract-items/extract-items.type';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { MENU_PARTS_SHADES, MENU_PARTS_TILE_BYTES } from '../menu-parts-source';
import { INK_COLOUR, LETTER_FILE, LETTER_INK, LETTER_NAMES, LEVEL_FILE } from './extract-menu-letters.constants';
import { LETTER, LIFT_MARK, LIFT_MARKS, MENU_LANGUAGES, SHEET_TILES } from './menu-words-source.constants';

const extractMenuLetters = (rom: GbaRomReader): SpriteBuffer[] => {
  const address = MENU_LANGUAGES[0]?.sheets[Math.floor(LETTER / SHEET_TILES)];
  if (address === undefined) return [];
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(address)).data;
  const fileOf = (name: string, tile: number): SpriteBuffer => {
    const shades = decodeGbaPacked4bppTile(sheet, (tile % SHEET_TILES) * MENU_PARTS_TILE_BYTES)
      .map((colour) => (MENU_PARTS_SHADES[colour] === LETTER_INK ? LETTER_INK : 0));
    return { name: `${name}.png`, bytes: new Uint8Array(paintIndexedTile(shades, () => snesToRgba(INK_COLOUR)).toPngBuffer()) };
  };
  return [
    ...[...LETTER_NAMES].map((letter, at) => fileOf(`${LETTER_FILE}-${letter}`, LETTER + at)),
    ...[LIFT_MARK, ...LIFT_MARKS].map((tile, at) => fileOf(`${LEVEL_FILE}-${at + 1}`, tile)),
  ];
};

export { extractMenuLetters };

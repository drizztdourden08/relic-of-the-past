/* @layer shared-game @kind logic */
import { isCyrillicLetter } from '../compose/is-cyrillic-letter';
import { latinLetterSet } from '../compose/latin-letter-set';
import type { LetterFont } from '../latin-letters.type';
import { TILE_BYTES } from '../../extra-glyph-tiles.constants';
import { LOWER_TILE_OFFSET, MAX_WIDTH } from '../mask/mask.constants';
import { bankGlyphOf } from './bank-glyph-of';
import { FONT_ROW_GLYPHS, FONT_SHEET_GLYPHS } from './letter-table.constants';

const sheetBytes = (glyphs: number): number => Math.ceil(glyphs / FONT_ROW_GLYPHS) * LOWER_TILE_OFFSET * 2 * TILE_BYTES;

const upperTileOf = (glyph: number): number =>
  Math.floor(glyph / FONT_ROW_GLYPHS) * LOWER_TILE_OFFSET * 2 + (glyph % FONT_ROW_GLYPHS);

/** The font with the Cyrillic letters of the letter bank after its own, for a preview to measure and draw. */
const withCyrillicLetters = (font: LetterFont): LetterFont => {
  const letters = latinLetterSet().filter(isCyrillicLetter);
  const count = FONT_SHEET_GLYPHS + letters.length;
  const sheet = new Uint8Array(sheetBytes(count));
  sheet.set(font.sheet.subarray(0, sheetBytes(FONT_SHEET_GLYPHS)));
  const widths = new Uint8Array(count).fill(MAX_WIDTH);
  widths.set(font.widths.subarray(0, FONT_SHEET_GLYPHS));
  const alphabet = Array.from({ length: FONT_SHEET_GLYPHS }, (_, glyph) => font.alphabet[glyph] ?? '');
  letters.forEach((char, index) => {
    const drawn = bankGlyphOf(char, font);
    const upper = upperTileOf(FONT_SHEET_GLYPHS + index) * TILE_BYTES;
    sheet.set(drawn.tiles.subarray(0, TILE_BYTES), upper);
    sheet.set(drawn.tiles.subarray(TILE_BYTES), upper + LOWER_TILE_OFFSET * TILE_BYTES);
    widths[FONT_SHEET_GLYPHS + index] = drawn.width;
    alphabet.push(char);
  });
  return { sheet, widths, alphabet };
};

export { withCyrillicLetters };

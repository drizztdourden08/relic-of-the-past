/* @layer shared-asset-extraction @kind logic */
import { SHEET_GLYPH_BYTES, TILE_BYTES } from '../../japanese/font/japanese-font.constants';
import {
  BOTTOM_LEFT_TILE, BOTTOM_TILE_OFFSET, GLYPHS_PER_ROW, TILEMAP_GLYPHS, TILES_PER_ROW, TO_RIGHT_TILE, TOP_LEFT_TILE,
} from './japanese-screens.constants';

const tileOf = (glyph: number): number =>
  Math.floor(glyph / GLYPHS_PER_ROW) * TILES_PER_ROW + (glyph % GLYPHS_PER_ROW);

const menuTile = (sheet: Uint8Array, glyph: number, tile: number): Uint8Array => {
  const left = glyph * SHEET_GLYPH_BYTES + tile * TILE_BYTES;
  const right = left + TO_RIGHT_TILE * TILE_BYTES;
  return Uint8Array.from({ length: TILE_BYTES }, (_, i) => ((sheet[left + i] ?? 0) << 1) | ((sheet[right + i] ?? 0) >> 7));
};

const buildJapaneseTilemapFont = (sheet: Uint8Array): Uint8Array => {
  const out = new Uint8Array(TILEMAP_GLYPHS * 2 * TILE_BYTES);
  for (let glyph = 0; glyph < TILEMAP_GLYPHS; glyph += 1) {
    const top = tileOf(glyph);
    out.set(menuTile(sheet, glyph, TOP_LEFT_TILE), top * TILE_BYTES);
    out.set(menuTile(sheet, glyph, BOTTOM_LEFT_TILE), (top + BOTTOM_TILE_OFFSET) * TILE_BYTES);
  }
  return out;
};

export { buildJapaneseTilemapFont };

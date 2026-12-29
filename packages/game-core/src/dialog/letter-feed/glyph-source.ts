/* @layer bridge-wasm @kind logic */
import { wasmGetDialogFont, wasmGetDialogPalette } from '../../bridge/dialog';
import type { FontView } from '../../bridge/dialog';
import { dialogFontGeneration } from '../../session-dialogue/letter-bank';
import { SHEET_TILES, WIDTH_TABLE } from '../glyph-atlas/glyph-atlas.constants';
import { letterFeed } from './letter-feed';
import type { GlyphSource } from './letter-feed.type';

const bytesOf = ({ heap, ptr, size }: FontView): Uint8Array => heap.slice(ptr, ptr + size);

const coreSource = (): GlyphSource | null => {
  const sheet = wasmGetDialogFont(SHEET_TILES);
  const widthTable = wasmGetDialogFont(WIDTH_TABLE);
  const palette = wasmGetDialogPalette();
  if (!sheet || !widthTable || !palette) return null;
  return {
    key: `${sheet.ptr}:${sheet.size}:${dialogFontGeneration()}`,
    palette,
    tiles: () => bytesOf(sheet),
    widths: () => bytesOf(widthTable),
  };
};

const glyphSource = (): GlyphSource | null => {
  const fed = letterFeed.current;
  if (!fed) return coreSource();
  return { key: fed.key, palette: fed.palette, tiles: () => fed.tiles, widths: () => fed.widths };
};

export { glyphSource };

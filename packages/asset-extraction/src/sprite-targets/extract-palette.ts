/* @layer shared-asset-extraction @kind logic */
import type { SpriteSource } from '../item-sprites/sources';
import type { ExtractedPalette, TargetArtPalette } from './extract-target.type';
import { readPaletteColors } from './read-palette-colors';
import { CELL_COLORS, NO_COLOR } from './sprite-cell.constants';

const extractPalette = (rom: SpriteSource, { id, source, more }: TargetArtPalette): ExtractedPalette => {
  const colors = readPaletteColors(rom, source);
  if (!more || more.length === 0) return { id, at: source.at, colors };
  const row = Array.from({ length: CELL_COLORS }, () => NO_COLOR);
  for (const part of [source, ...more]) {
    readPaletteColors(rom, part).forEach((color, place) => { row[part.at - 1 + place] = color; });
  }
  return { id, at: 1, colors: row };
};

export { extractPalette };

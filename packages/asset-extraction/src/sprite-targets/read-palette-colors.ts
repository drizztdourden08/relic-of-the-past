/* @layer shared-asset-extraction @kind logic */
import { snesToRgba } from '../graphics/palette';
import type { SpriteSource } from '../item-sprites/sources';
import type { PaletteSource } from './palette-source.type';
import { HEX } from './sprite-cell.constants';

const colorHex = (word: number): string => {
  const [red, green, blue] = snesToRgba(word);
  return `#${[red, green, blue].map((value) => value.toString(HEX).padStart(2, '0')).join('')}`;
};

const readPaletteColors = (source: SpriteSource, palette: PaletteSource): string[] =>
  source.readPaletteWords(palette.table, palette.first, palette.count).map(colorHex);

export { readPaletteColors };

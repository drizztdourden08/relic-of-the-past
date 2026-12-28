/* @layer renderer-components @kind logic */
import { colorSpan } from './color-span';
import { hexRgb } from './hex-rgb';
import type { PixelEdit, PixelParams } from './import-picture.type';
import { nearestColor } from './nearest-color';

const importedPixel = ({ target, art, paletteOf, hits, rgb }: PixelParams): PixelEdit | null => {
  const seen = hits.find(({ cell, index }) => art.cells[cell]?.[index] !== 0);
  const hit = seen ?? hits[0];
  if (!hit) return null;
  const palette = paletteOf(hit.cell);
  const row = art.rows[palette];
  if (!row) return null;
  const shown = seen ? hexRgb(row[art.cells[seen.cell]?.[seen.index] ?? 0] ?? '') : [];
  if (seen && shown.every((value, channel) => value === rgb[channel])) return null;
  return { hit, value: nearestColor({ row, ...colorSpan(target, palette) }, rgb) };
};

export { importedPixel };

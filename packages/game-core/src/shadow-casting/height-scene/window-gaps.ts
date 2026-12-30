/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { FEWEST_GAPS, OUTLINE_SHARE, PANE_SHARE } from './height-scene.constants';
import type { PixelBox } from './height-scene.type';

const brightnessOf = (color: number): number => Math.max(color & 31, (color >> 5) & 31, (color >> 10) & 31);

const windowGaps = ({ entries, isInk, palette, width: stride }: AreaPixels, { x, y, width, height }: PixelBox): Uint8Array => {
  const entryAt = (col: number, row: number): number => entries[(y + row) * stride + x + col] ?? 0;
  const inkIn = (cells: [number, number][]): number => cells.filter(([col, row]) => isInk[entryAt(col, row)] === 1).length / cells.length;
  const column = (col: number): [number, number][] => Array.from({ length: height }, (_, row) => [col, row]);
  let left = 0, right = width - 1, bottom = height - 1;
  while (left < right && inkIn(column(left)) >= OUTLINE_SHARE) left += 1;
  while (right > left && inkIn(column(right)) >= OUTLINE_SHARE) right -= 1;
  while (bottom > 0 && inkIn(Array.from({ length: width }, (_, col) => [col, bottom])) >= OUTLINE_SHARE) bottom -= 1;

  const cells = Array.from({ length: width * height }, (_, cell): [number, number] => [cell % width, Math.floor(cell / width)]);
  const isInside = ([col, row]: [number, number]): boolean => col >= left && col <= right && row <= bottom;
  const gaps = Uint8Array.from(cells, (cell) => (isInside(cell) && isInk[entryAt(...cell)] === 1 ? 1 : 0));
  if (gaps.reduce((sum, gap) => sum + gap, 0) >= FEWEST_GAPS * cells.length) return gaps;
  const bright = cells.map((cell) => brightnessOf(palette[entryAt(...cell)] ?? 0)), most = Math.max(...bright);
  return Uint8Array.from(bright, (value) => (value >= most * PANE_SHARE ? 1 : 0));
};

export { windowGaps };

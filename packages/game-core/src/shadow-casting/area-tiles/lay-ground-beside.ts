/* @layer bridge-wasm @kind logic */
import { strangeGroundOf } from '@rotp/game-data';
import { GROUND_ATTRIBUTES, LEFT_PIXEL, TILE_PX } from './area-tiles.constants';
import type { AreaPixels, AreaTiles } from './area-tiles.type';
import { colorsAtStrange } from './colors-at-strange';
import { groundCellBeside } from './ground-cell-beside';
import { isWaterAttribute } from './is-water-attribute';

const strangeReader = ({ hashes }: AreaPixels): ((cell: number) => number[] | null) => {
  const known = new Map<number, number[] | null>();
  return (cell) => {
    const hash = hashes[cell] ?? 0, found = known.get(hash);
    if (found !== undefined) return found;
    const rows = strangeGroundOf(hash);
    known.set(hash, rows);
    return rows;
  };
};

const layGroundBeside = ({ stride, words }: AreaTiles, out: AreaPixels): void => {
  const { cols, rows, width, entries, palette, isInk, attributes, laid } = out, strangeAt = strangeReader(out);
  const pixelsOf = (cell: number): number[] => {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    return Array.from({ length: TILE_PX * TILE_PX }, (_, at) => start + Math.floor(at / TILE_PX) * width + (at % TILE_PX));
  };
  const isWater = (cell: number): boolean => isWaterAttribute(attributes[cell] ?? 0);
  const isPlain = (cell: number): boolean => {
    const entry = entries[pixelsOf(cell)[0] ?? 0] ?? 0;
    return isInk[entry] !== 1 && pixelsOf(cell).every((pixel) => entries[pixel] === entry);
  };
  const isGround = (cell: number): boolean => !strangeAt(cell) && (GROUND_ATTRIBUTES.has(attributes[cell] ?? 0) || isWater(cell) || isPlain(cell));
  const isStrange = (x: number, y: number): boolean => {
    const strange = strangeAt(Math.floor(y / TILE_PX) * cols + Math.floor(x / TILE_PX));
    return strange !== null && (((strange[y % TILE_PX] ?? 0) << (x % TILE_PX)) & LEFT_PIXEL) !== 0;
  };
  const sourceOf = (cell: number): number | null => {
    const beside = colorsAtStrange(out, isStrange, { left: (cell % cols) * TILE_PX, top: Math.floor(cell / cols) * TILE_PX });
    const likeness = (other: number): number => pixelsOf(other).reduce((sum, pixel) => sum + (beside.get(palette[entries[pixel] ?? 0] ?? 0) ?? 0), 0);
    const pictureOf = (other: number): number => words[Math.floor(other / cols) * stride + (other % cols)] ?? 0;
    return groundCellBeside({ cols, rows, isGround, pictureOf, likeness }, cell);
  };
  const strangeCells = Array.from({ length: cols * rows }, (_, cell) => cell).filter((cell) => strangeAt(cell));
  for (const { cell, from } of strangeCells.map((at) => ({ cell: at, from: sourceOf(at) }))) {
    if (from === null || isWater(from)) continue;
    const source = pixelsOf(from);
    for (const [at, pixel] of pixelsOf(cell).entries()) {
      if (!isStrange(pixel % width, Math.floor(pixel / width))) continue;
      entries[pixel] = entries[source[at] ?? 0] ?? 0;
      laid[pixel] = 1;
    }
  }
};

export { layGroundBeside };

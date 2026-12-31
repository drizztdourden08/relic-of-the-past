/* @layer bridge-wasm @kind logic */
import { GROUND_ATTRIBUTES, LEFT_PIXEL, TILE_PIXELS, TILE_PX } from './area-tiles.constants';
import type { AreaPixels, AreaTiles, GroundBeside, LaidCell, LaidPixels } from './area-tiles.type';
import { colorsAtStrange } from './colors-at-strange';
import { groundCellBeside } from './ground-cell-beside';
import { isWaterAttribute } from './is-water-attribute';
import { strangeCells } from './strange-cells';

const groundBeside = ({ stride, words }: Pick<AreaTiles, 'stride' | 'words'>, out: AreaPixels): GroundBeside => {
  const { cols, rows, width, entries, palette, isInk, attributes, laid } = out, strange = strangeCells(out.hashes);
  const startOf = (cell: number): number => Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
  const pixelOf = (start: number, at: number): number => start + Math.floor(at / TILE_PX) * width + (at % TILE_PX);
  const isWater = (cell: number): boolean => isWaterAttribute(attributes[cell] ?? 0);
  const isPlain = (cell: number): boolean => {
    const start = startOf(cell), entry = entries[start] ?? 0;
    if (isInk[entry] === 1) return false;
    for (let at = 1; at < TILE_PIXELS; at += 1) if (entries[pixelOf(start, at)] !== entry) return false;
    return true;
  };
  const isGround = (cell: number): boolean => !strange.has(cell) && (GROUND_ATTRIBUTES.has(attributes[cell] ?? 0) || isWater(cell) || isPlain(cell));
  const isStrange = (x: number, y: number): boolean => {
    const mask = strange.get(Math.floor(y / TILE_PX) * cols + Math.floor(x / TILE_PX));
    return mask !== undefined && (((mask[y % TILE_PX] ?? 0) << (x % TILE_PX)) & LEFT_PIXEL) !== 0;
  };
  const sourceOf = (cell: number): number | null => {
    const beside = colorsAtStrange(out, isStrange, { left: (cell % cols) * TILE_PX, top: Math.floor(cell / cols) * TILE_PX });
    const likeness = (other: number): number => {
      const start = startOf(other);
      let sum = 0;
      for (let at = 0; at < TILE_PIXELS; at += 1) sum += beside.get(palette[entries[pixelOf(start, at)] ?? 0] ?? 0) ?? 0;
      return sum;
    };
    const pictureOf = (other: number): number => words[Math.floor(other / cols) * stride + (other % cols)] ?? 0;
    return groundCellBeside({ cols, rows, isGround, pictureOf, likeness }, cell);
  };
  const lay = ({ cell, from }: LaidCell): LaidPixels => {
    const to = startOf(cell), source = startOf(from), pixels: number[] = [];
    for (let at = 0; at < TILE_PIXELS; at += 1) {
      const pixel = pixelOf(to, at);
      if (!isStrange(pixel % width, Math.floor(pixel / width))) continue;
      entries[pixel] = entries[pixelOf(source, at)] ?? 0;
      laid[pixel] = 1;
      pixels.push(pixel);
    }
    return { pixels, toSource: source - to };
  };
  const drySource = (cell: number): number | null => {
    const from = sourceOf(cell);
    return from === null || isWater(from) ? null : from;
  };
  return { cells: [...strange.keys()], lay, sourceOf: drySource };
};

export { groundBeside };

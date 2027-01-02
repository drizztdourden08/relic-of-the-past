/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundBase } from '../../shadow-casting/height-scene';
import type { WideLevels } from '../level-slope';
import { borderHeights } from './border-heights';
import { MEET_PX, MOST_MEET, RIM_TILES } from './rimmed-land.constants';
import type { BorderLine } from './rimmed-land.type';

const linesOf = (size: number): BorderLine[] => {
  const first = RIM_TILES * size + RIM_TILES, last = size - 2 * RIM_TILES - 1;
  return [
    { start: first, along: size, inward: 1 }, { start: first + last, along: size, inward: -1 },
    { start: first, along: 1, inward: size }, { start: first + last * size, along: 1, inward: -size },
  ];
};

const between = (heights: readonly (number | null)[], pixel: number): number | null => {
  const at = (pixel + 0.5) / TILE_PX - 0.5, low = Math.floor(at), one = heights[low] ?? heights[low + 1], other = heights[low + 1] ?? heights[low];
  return typeof one === 'number' && typeof other === 'number' && typeof heights[Math.floor(pixel / TILE_PX)] === 'number' ? one + (other - one) * (at - low) : null;
};

const meetBorders = (base: GroundBase, wide: WideLevels): GroundBase => {
  const { size } = wide, width = size * TILE_PX, { tiles, heights, plan } = base;
  const pixelOf = ({ start, along, inward }: BorderLine, pixel: number, depth: number): number => {
    const col = start % size, row = Math.floor(start / size), isUpright = along === size, isFromEnd = inward < 0;
    const edge = (isUpright ? col : row) * TILE_PX + (isFromEnd ? TILE_PX - 1 - depth : depth), side = (isUpright ? row : col) * TILE_PX + pixel;
    return isUpright ? side * width + edge : edge * width + side;
  };
  const isCliff = (at: number): boolean => tiles[Math.floor(Math.floor(at / width) / TILE_PX) * size + Math.floor((at % width) / TILE_PX)] === 'cliff';
  for (const line of linesOf(size)) {
    const wanted = borderHeights(wide, line);
    for (let pixel = 0; pixel < wanted.length * TILE_PX; pixel += 1) {
      const height = between(wanted, pixel), off = height === null ? 0 : height - (heights[pixelOf(line, pixel, 0)] ?? 0);
      if (off === 0 || Math.abs(off) > MOST_MEET || isCliff(pixelOf(line, pixel, 0))) continue;
      for (let depth = 0; depth < MEET_PX; depth += 1) {
        const at = pixelOf(line, pixel, depth), share = 1 - depth / MEET_PX;
        if (isCliff(at)) break;
        if (plan !== heights && plan[at] === heights[at]) plan[at] = (plan[at] ?? 0) + off * share;
        heights[at] = (heights[at] ?? 0) + off * share;
      }
    }
  }
  return base;
};

export { meetBorders };

/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { groundEntries } from './ground-entries';
import { LOWEST_CLIFF } from './height-scene.constants';
import type { CliffFaces, CliffSides, LevelCell } from './height-scene.type';
import { spreadGround } from './spread-ground';

const cliffGround = (area: AreaPixels, tiles: readonly LevelCell[], sides: CliffSides, known: ReadonlySet<number>): CliffFaces => {
  const { cols, width, height, entries } = area, { low, high } = sides;
  const ground = groundEntries(area, tiles, sides, known);
  const levels = new Float32Array(width * height), lows = new Float32Array(width * height), highs = new Float32Array(width * height);
  const cliffs: number[] = [];
  const isRail = (cell: number): boolean => {
    const beside = [tiles[cell - 1], tiles[cell + 1]];
    return beside.includes(null) && beside.includes('cliff');
  };
  for (const [cell, tile] of tiles.entries()) {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX, under = low[cell] ?? 0, over = high[cell] ?? 0;
    const level = typeof tile === 'number' && !isRail(cell) ? tile : Infinity;
    const isCliff = tile === 'cliff' && over - under >= LOWEST_CLIFF;
    for (let row = start; row < start + TILE_PX * width; row += width) {
      levels.fill(isCliff ? NaN : level, row, row + TILE_PX);
      if (!isCliff) continue;
      lows.fill(under, row, row + TILE_PX);
      highs.fill(over, row, row + TILE_PX);
      for (let at = row; at < row + TILE_PX; at += 1) cliffs.push(at);
    }
  }
  spreadGround(levels, width, cliffs, (at) => ground.has(entries[at] ?? 0));
  return { levels, lows, highs, pixels: Int32Array.from(cliffs.filter((at) => Number.isNaN(levels[at] ?? 0))) };
};

export { cliffGround };

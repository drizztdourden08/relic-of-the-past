/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { groundEntries } from './ground-entries';
import { LOWEST_CLIFF } from './height-scene.constants';
import type { CliffFaces, CliffSides, LevelCell } from './height-scene.type';

const cliffGround = (area: AreaPixels, tiles: readonly LevelCell[], sides: CliffSides, known: ReadonlySet<number>): CliffFaces => {
  const { cols, width, height, entries } = area, { low, high } = sides;
  const ground = groundEntries(area, tiles, sides, known);
  const levels = new Float32Array(width * height), lows = new Float32Array(width * height), highs = new Float32Array(width * height);
  const open: number[] = [], cliffs: number[] = [];
  for (const [cell, tile] of tiles.entries()) {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX, under = low[cell] ?? 0, over = high[cell] ?? 0;
    const isCliff = tile === 'cliff' && over - under >= LOWEST_CLIFF;
    for (let row = start; row < start + TILE_PX * width; row += width) {
      levels.fill(isCliff ? NaN : typeof tile === 'number' ? tile : Infinity, row, row + TILE_PX);
      if (!isCliff) continue;
      lows.fill(under, row, row + TILE_PX);
      highs.fill(over, row, row + TILE_PX);
      for (let at = row; at < row + TILE_PX; at += 1) cliffs.push(at);
    }
  }
  const ways = [1, -1, width, -width];
  const levelBeside = (at: number): number | undefined => ways.map((way) => levels[at + way]).find((level) => level !== undefined && Number.isFinite(level));
  for (const at of cliffs) {
    if (!ground.has(entries[at] ?? 0)) continue;
    const level = levelBeside(at);
    if (level === undefined) continue;
    levels[at] = level;
    open.push(at);
  }
  for (let at = open.pop(); at !== undefined; at = open.pop()) {
    for (const way of ways) {
      const next = at + way;
      if (!Number.isNaN(levels[next] ?? 0) || !ground.has(entries[next] ?? 0)) continue;
      levels[next] = levels[at] ?? 0;
      open.push(next);
    }
  }
  return { levels, lows, highs, pixels: Int32Array.from(cliffs.filter((at) => Number.isNaN(levels[at] ?? 0))) };
};

export { cliffGround };

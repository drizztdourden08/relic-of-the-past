/* @layer bridge-wasm @kind logic */
import { STAIR_ATTRIBUTE, TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { groundEntries } from './ground-entries';
import { LOWEST_CLIFF } from './height-scene.constants';
import type { CliffFaces, CliffSides, LevelCell } from './height-scene.type';
import { spreadGround } from './spread-ground';

const cliffGround = (area: AreaPixels, tiles: readonly LevelCell[], sides: CliffSides, always: ReadonlySet<number>): CliffFaces => {
  const { cols, width, height, entries } = area, { low, high } = sides;
  const isStair = (cell: number): boolean => tiles[cell] === null && area.attributes[cell] === STAIR_ATTRIBUTE;
  const isRail = (cell: number): boolean => tiles[cell] !== 'cliff'
    && ((isStair(cell - 1) && tiles[cell + 1] === 'cliff') || (isStair(cell + 1) && tiles[cell - 1] === 'cliff'));
  const levelOf = (cell: number, tile: LevelCell): number => {
    if (isRail(cell) || isStair(cell)) return -Infinity;
    return typeof tile === 'number' ? tile : Infinity;
  };
  const ground = groundEntries(area, tiles, sides, always);
  const levels = new Float32Array(width * height), lows = new Float32Array(width * height), highs = new Float32Array(width * height);
  const cliffs: number[] = [];
  for (const [cell, tile] of tiles.entries()) {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX, under = low[cell] ?? 0, over = high[cell] ?? 0;
    const level = levelOf(cell, tile);
    const isCliff = tile === 'cliff' && over - under >= LOWEST_CLIFF;
    for (let row = start; row < start + TILE_PX * width; row += width) {
      levels.fill(isCliff ? NaN : level, row, row + TILE_PX);
      if (!isCliff) continue;
      lows.fill(under, row, row + TILE_PX);
      highs.fill(over, row, row + TILE_PX);
      for (let at = row; at < row + TILE_PX; at += 1) cliffs.push(at);
    }
  }
  const isPost = (cell: number): boolean => tiles[cell] === 'cliff' && [cell - 1, cell + 1].some((next) => isRail(next) || isStair(next));
  const known = Uint8Array.from({ length: 256 }, (_, entry) => (ground.has(entry) ? 1 : 0)), isGround = entries.map((entry) => known[entry] ?? 0);
  for (const cell of tiles.keys()) {
    if (!isPost(cell)) continue;
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = start; row < start + TILE_PX * width; row += width) isGround.fill(0, row, row + TILE_PX);
  }
  spreadGround(levels, width, cliffs, isGround);
  return { levels, lows, highs, pixels: Int32Array.from(cliffs.filter((at) => Number.isNaN(levels[at] ?? 0))) };
};

export { cliffGround };

/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { fallBetween } from './fall-between';
import { groundEntries } from './ground-entries';
import { ABYSS_ENTRIES, ABYSS_PX, BROW_ENTRIES, BROW_PX, FALL_ATTRIBUTE, LOWEST_CLIFF, NO_ENTRY, SHORE_ENTRIES } from './height-scene.constants';
import type { CliffFaces, CliffSides, LevelCell } from './height-scene.type';
import { spreadBrow } from './spread-brow';
import { spreadGround } from './spread-ground';
import { spreadWall } from './spread-wall';
import { stairCells } from './stair-cells';

const cliffGround = (area: AreaPixels, tiles: readonly LevelCell[], sides: CliffSides, always: ReadonlySet<number>): CliffFaces => {
  const { cols, width, height, entries } = area, { isStair, isPost } = stairCells(area, tiles);
  const isBanked = fallBetween(area, (cell) => tiles[cell] === 'cliff' && area.attributes[cell] !== FALL_ATTRIBUTE);
  const isFall = (cell: number): boolean => isBanked(cell) || (isBanked(cell - cols) && area.attributes[cell] === FALL_ATTRIBUTE);
  const levels = new Float32Array(width * height), lows = new Float32Array(width * height), highs = new Float32Array(width * height);
  const cliffs: number[] = [], looks = entries.slice();
  const eachRow = (cell: number, run: (from: number, to: number) => void): void => {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = start; row < start + TILE_PX * width; row += width) run(row, row + TILE_PX);
  };
  const layPlain = (cell: number, tile: LevelCell): void => {
    const level = typeof tile === 'number' ? tile : Infinity;
    eachRow(cell, (from, to) => levels.fill(isStair(cell) ? -Infinity : level, from, to));
  };
  const layCliff = (cell: number, low: number, high: number): void => eachRow(cell, (from, to) => {
    levels.fill(NaN, from, to);
    lows.fill(low, from, to);
    highs.fill(high, from, to);
    for (let at = from; at < to; at += 1) cliffs.push(at);
  });

  const ground = groundEntries(area, tiles, sides, always);
  const known = Uint8Array.from({ length: 256 }, (_, entry) => (ground.has(entry) ? 1 : 0)), isGround = entries.map((entry) => known[entry] ?? 0);
  for (const [cell, tile] of tiles.entries()) {
    const low = sides.low[cell] ?? 0, high = sides.high[cell] ?? 0;
    if (tile === 'cliff' && high - low >= LOWEST_CLIFF) layCliff(cell, low, high);
    else layPlain(cell, tile);
    if (isPost(cell) || isFall(cell)) eachRow(cell, (from, to) => isGround.fill(0, from, to));
    if (isFall(cell)) eachRow(cell, (from, to) => looks.fill(NO_ENTRY, from, to));
  }
  spreadWall({ levels, lows, highs }, { width, entries: looks, isGround, cliffs });
  spreadGround(levels, width, cliffs, isGround);
  const spread = (known: ReadonlySet<number>, wanted: Float32Array, isOwn = false): void =>
    spreadBrow(levels, { width, cliffs, isBrow: looks.map((entry) => (known.has(entry) ? 1 : 0)), wanted, isOwn, reach: isOwn ? ABYSS_PX : BROW_PX });
  spread(BROW_ENTRIES, highs);
  spread(SHORE_ENTRIES, lows);
  spread(ABYSS_ENTRIES, lows, true);
  return { levels, lows, highs, pixels: Int32Array.from(cliffs.filter((at) => Number.isNaN(levels[at] ?? 0))) };
};

export { cliffGround };

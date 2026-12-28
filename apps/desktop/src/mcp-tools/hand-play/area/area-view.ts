/* @layer renderer-app @kind logic */
import type { DevCore, LiveTiles, Point } from '@rotp/game-core';
import type { ObstacleView, TileThing } from '@rotp/navigation';
import { tilePixel } from '@rotp/navigation';
import { SCREEN_TILES, TILE_PX } from '../hand-play.constants';
import { CELL } from '../object-kinds.constants';
import { quarterObjects } from '../quarter-objects';
import { hasTool } from './has-tool';
import { INDOOR_SOLIDS, OUTDOOR_SOLIDS, PASSED_KINDS, PEG_OPENER } from './solid-attrs.constants';

interface TiledQuarter {
  origin: Point;
  tiles: LiveTiles | null;
}

const thingsOf = (core: DevCore, { origin, tiles }: TiledQuarter, corner: Point): TileThing[] => {
  if (!tiles) return [];
  const down = (origin.y - corner.y) / TILE_PX;
  const right = (origin.x - corner.x) / TILE_PX;
  return quarterObjects(tiles)
    .filter(({ found }) => PASSED_KINDS.has(found.kind))
    .map(({ floor, tile, found: { kind, size, needs } }) => ({
      floor,
      tile: { row: tile.row + down, col: tile.col + right },
      rows: Math.max(CELL, size),
      cols: Math.max(CELL, size),
      blocker: { kind, needs, has: hasTool(core, needs), position: tilePixel(origin, tile), opens: kind === 'raised-peg' ? PEG_OPENER : null },
    }));
};

const areaView = (core: DevCore, quarters: readonly TiledQuarter[], corner: Point, indoors: boolean): ObstacleView => {
  const solids = indoors ? INDOOR_SOLIDS : OUTDOOR_SOLIDS;
  const quarterAt = (row: number, col: number): TiledQuarter | undefined => quarters.find(({ origin }) =>
    origin.x === corner.x + Math.floor(col / SCREEN_TILES) * SCREEN_TILES * TILE_PX
    && origin.y === corner.y + Math.floor(row / SCREEN_TILES) * SCREEN_TILES * TILE_PX);
  return {
    isSolid: (floor, row, col) => {
      const attrs = quarterAt(row, col)?.tiles?.floors[floor];
      return !attrs || solids.has(attrs[(row % SCREEN_TILES) * SCREEN_TILES + (col % SCREEN_TILES)] ?? 1);
    },
    things: quarters.flatMap((quarter) => thingsOf(core, quarter, corner)),
  };
};

export { areaView };

/* @layer renderer-app @kind logic */
import type { GridPos } from '@rotp/game-core';
import { SCREEN_TILES } from './hand-play.constants';
import type { FoundObject, KindAt } from './screen-objects.type';

const isInside = ({ row, col }: GridPos, { tile, found }: FoundObject): boolean =>
  row >= tile.row && row < tile.row + found.size && col >= tile.col && col < tile.col + found.size;

const scanObjects = (kindAt: KindAt, step: number): FoundObject[] => {
  const objects: FoundObject[] = [];
  for (let index = 0; index < SCREEN_TILES * SCREEN_TILES; index += 1) {
    const at = { row: Math.floor(index / SCREEN_TILES), col: index % SCREEN_TILES };
    const found = kindAt(at);
    if (!found || objects.some((object) => object.found.kind === found.kind && isInside(at, object))) continue;
    objects.push({ tile: { row: at.row - (at.row % step), col: at.col - (at.col % step) }, found });
  }
  return objects;
};

export { scanObjects };

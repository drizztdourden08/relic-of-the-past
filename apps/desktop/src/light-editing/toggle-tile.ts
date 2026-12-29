/* @layer renderer-app @kind logic */
import { tileKey } from '@rotp/game-core';
import type { AreaPixels, FoundObject, ShadowObject } from '@rotp/game-core';
import { TILE } from './light-editing.constants';
import type { TilePoint } from './light-editing.type';

const toggleTile = (object: ShadowObject, place: Pick<FoundObject, 'x' | 'y'>, area: AreaPixels, { col, row }: TilePoint): ShadowObject => {
  const x = col - place.x / TILE, y = row - place.y / TILE;
  if (x < 0 || y < 0 || x >= object.cols || y >= object.rows) return object;
  const cell = y * object.cols + x;
  const next = object.tiles[cell] === null ? tileKey(area.hashes[row * area.cols + col] ?? 0) : null;
  return { ...object, tiles: object.tiles.map((tile, at) => (at === cell ? next : tile)) };
};

export { toggleTile };

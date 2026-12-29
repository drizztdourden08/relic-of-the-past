/* @layer renderer-app @kind logic */
import { tileKey } from '@rotp/game-core';
import type { ShadowObject } from '@rotp/game-core';
import { freeId } from './free-id';
import { isGroundTile } from './is-ground-tile';
import { NEW_PART, TILE } from './light-editing.constants';
import type { FromArea } from './light-editing.type';

const objectFromArea = ({ project, area, rect }: FromArea, name: string): ShadowObject => {
  const cols = rect.width / TILE, rows = rect.height / TILE;
  const left = rect.x / TILE, top = rect.y / TILE;
  const ground = new Set(project.ground);
  const tiles = Array.from({ length: cols * rows }, (_, cell) => {
    const col = left + (cell % cols), row = top + Math.floor(cell / cols);
    return isGroundTile(area, ground, col, row) ? null : tileKey(area.hashes[row * area.cols + col] ?? 0);
  });
  const hasTiles = tiles.some((tile) => tile !== null);
  return {
    id: freeId('object', project.objects), name, cols, rows,
    tiles: hasTiles ? tiles : tiles.map((_, cell) => tileKey(area.hashes[(top + Math.floor(cell / cols)) * area.cols + left + (cell % cols)] ?? 0)),
    outline: null, lamps: [],
    parts: [{ ...NEW_PART, id: 'part-1', width: rect.width, height: rect.height, front: Math.round(rect.height * 0.4) }],
  };
};

export { objectFromArea };

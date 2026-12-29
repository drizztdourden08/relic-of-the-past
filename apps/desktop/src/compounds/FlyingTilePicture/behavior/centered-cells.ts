/* @layer renderer-components @kind logic */
import { FLOOR_TILES, TILE_BOX, TILE_SIDE } from '../FlyingTilePicture.constants';
import type { FlyingTileMark } from '../FlyingTilePicture.type';

const spanOf = (values: readonly number[]): number => (values.length === 0 ? 0 : Math.max(...values) + 1);

const centeredCells = (cells: readonly FlyingTileMark[]): FlyingTileMark[] => {
  const seam = (TILE_BOX - TILE_SIDE) / 2 / TILE_BOX;
  const left = (FLOOR_TILES - spanOf(cells.map(({ x }) => x))) / 2 + seam;
  const top = (FLOOR_TILES - spanOf(cells.map(({ y }) => y))) / 2 + seam;
  return cells.map(({ x, y }) => ({ x: x + left, y: y + top }));
};

export { centeredCells };

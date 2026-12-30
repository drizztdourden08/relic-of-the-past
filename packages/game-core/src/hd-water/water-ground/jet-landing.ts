/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { WALL_ROWS } from './water-ground.constants';
import type { FallFoot, FallGround } from './water-ground.type';

const jetLanding = ({ left, right, y }: FallFoot, { cols, depths }: Pick<FallGround, 'cols' | 'depths'>): number => {
  const row = (y / TILE_PX - 1) * cols, sides = [row + left / TILE_PX - 1, row + right / TILE_PX];
  return sides.some((at) => (depths[at] ?? 0) > 0) ? y - TILE_PX + WALL_ROWS : y + WALL_ROWS;
};

export { jetLanding };

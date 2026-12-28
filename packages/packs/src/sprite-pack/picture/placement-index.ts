/* @layer shared-storage @kind logic */
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import type { PicturePoint, Placement } from './picture.type';

const placementIndex = (placement: Placement, point: PicturePoint): number => {
  const localX = point.x - placement.x;
  const localY = point.y - placement.y;
  if (localX < 0 || localY < 0 || localX >= SPRITE_CELL_SIZE || localY >= SPRITE_CELL_SIZE) return -1;
  const sourceX = placement.flipX ? SPRITE_CELL_SIZE - 1 - localX : localX;
  const sourceY = placement.flipY ? SPRITE_CELL_SIZE - 1 - localY : localY;
  return sourceY * SPRITE_CELL_SIZE + sourceX;
};

export { placementIndex };

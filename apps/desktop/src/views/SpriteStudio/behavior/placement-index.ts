/* @layer renderer-components @kind logic */
import { CELL } from './studio-art.constants';
import type { PicturePoint, Placement } from './studio-art.type';

const placementIndex = (placement: Placement, point: PicturePoint): number => {
  const localX = point.x - placement.x;
  const localY = point.y - placement.y;
  if (localX < 0 || localY < 0 || localX >= CELL || localY >= CELL) return -1;
  const sourceX = placement.flipX ? CELL - 1 - localX : localX;
  const sourceY = placement.flipY ? CELL - 1 - localY : localY;
  return sourceY * CELL + sourceX;
};

export { placementIndex };

/* @layer package @kind logic */
import type { PicturePoint } from '../picture/picture.type';
import { SIGHT_STEP_PX } from './referee.constants';

const isWallBetween = (one: PicturePoint, other: PicturePoint, isWall: (point: PicturePoint) => boolean): boolean => {
  const steps = Math.ceil(Math.max(Math.abs(other.x - one.x), Math.abs(other.y - one.y)) / SIGHT_STEP_PX);
  return Array.from({ length: Math.max(0, steps - 1) }, (_unused, step) => (step + 1) / steps)
    .some((share) => isWall({ x: one.x + (other.x - one.x) * share, y: one.y + (other.y - one.y) * share }));
};

export { isWallBetween };

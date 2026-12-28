/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import { partPlacements } from './part-placements';
import type { PictureLayout } from './picture.type';

const EMPTY: PictureLayout = { left: 0, top: 0, width: SPRITE_CELL_SIZE, height: SPRITE_CELL_SIZE, placements: [] };

const poseLayout = (target: SpriteTargetRecord, pose: TargetPose): PictureLayout => {
  const placements = [...pose.parts].reverse().flatMap((part) => partPlacements(target, part));
  if (placements.length === 0) return EMPTY;
  const left = Math.min(...placements.map(({ x }) => x));
  const top = Math.min(...placements.map(({ y }) => y));
  return {
    left,
    top,
    width: Math.max(...placements.map(({ x }) => x)) + SPRITE_CELL_SIZE - left,
    height: Math.max(...placements.map(({ y }) => y)) + SPRITE_CELL_SIZE - top,
    placements: placements.map((placement) => ({ ...placement, x: placement.x - left, y: placement.y - top })),
  };
};

export { poseLayout };

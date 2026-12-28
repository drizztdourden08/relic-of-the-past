/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import { partPlacements } from './part-placements';
import { CELL } from './studio-art.constants';
import type { PictureLayout } from './studio-art.type';

const poseLayout = (target: SpriteTargetRecord, pose: TargetPose): PictureLayout => {
  const placements = [...pose.parts].reverse().flatMap((part) => partPlacements(target, part));
  if (placements.length === 0) return { width: CELL, height: CELL, placements };
  const left = Math.min(...placements.map((placement) => placement.x));
  const top = Math.min(...placements.map((placement) => placement.y));
  const right = Math.max(...placements.map((placement) => placement.x)) + CELL;
  const bottom = Math.max(...placements.map((placement) => placement.y)) + CELL;
  return {
    width: right - left,
    height: bottom - top,
    placements: placements.map((placement) => ({ ...placement, x: placement.x - left, y: placement.y - top })),
  };
};

export { poseLayout };

/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { poseLayout, sheetLayout } from '@rotp/packs';
import type { PictureLayout } from '@rotp/packs';

const coverLayout = (target: SpriteTargetRecord): PictureLayout => {
  const pose = target.poses.find((candidate) => candidate.parts.length > 0);
  return pose ? poseLayout(target, pose) : sheetLayout(target);
};

export { coverLayout };

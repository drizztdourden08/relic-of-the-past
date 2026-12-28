/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { poseLayout } from './pose-layout';
import { sheetLayout } from './sheet-layout';
import type { PictureLayout } from './studio-art.type';

const coverLayout = (target: SpriteTargetRecord): PictureLayout => {
  const pose = target.poses.find((candidate) => candidate.parts.length > 0);
  return pose ? poseLayout(target, pose) : sheetLayout(target);
};

export { coverLayout };

/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { partPlacements } from './part-placements';

type PoseUse = { used: number; mirrored: number };

const poseUse = (target: SpriteTargetRecord, cell: string): PoseUse => {
  const use: PoseUse = { used: 0, mirrored: 0 };
  for (const pose of target.poses) {
    const found = pose.parts.flatMap((part) => partPlacements(target, part)).filter((placement) => placement.cell === cell);
    if (found.length > 0) use.used += 1;
    if (found.some((placement) => placement.flipX || placement.flipY)) use.mirrored += 1;
  }
  return use;
};

export { poseUse };

/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { poseCells } from './pose-cells';

const missingPose = (target: SpriteTargetRecord, drawn: readonly string[]): string | null => {
  if (drawn.length === 0) return null;
  const known = new Set(drawn);
  const untouched = target.poses.findIndex((pose) => {
    const cells = poseCells(target, pose.parts);
    return cells.length > 0 && !cells.some((cell) => known.has(cell));
  });
  return untouched < 0 ? null : String(untouched + 1);
};

export { missingPose };

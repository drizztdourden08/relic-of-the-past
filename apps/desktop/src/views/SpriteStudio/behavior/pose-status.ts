/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import { partPlacements } from './part-placements';
import { samePixels } from './same-pixels';
import type { StudioArt } from './studio-art.type';

type PoseStatus = 'game' | 'edited' | 'done';

type PoseStatusParams = { target: SpriteTargetRecord; pose: TargetPose; draft: StudioArt; saved: StudioArt; game: StudioArt };

const poseStatus = ({ target, pose, draft, saved, game }: PoseStatusParams): PoseStatus => {
  const cells = pose.parts.flatMap((part) => partPlacements(target, part)).map((placement) => placement.cell);
  if (cells.some((cell) => !samePixels(draft.cells[cell], saved.cells[cell]))) return 'edited';
  return cells.some((cell) => !samePixels(draft.cells[cell], game.cells[cell])) ? 'done' : 'game';
};

export { poseStatus };

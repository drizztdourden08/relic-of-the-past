/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import { partPlacements } from '@rotp/packs';
import { paletteOfCell } from './palette-of-cell';
import { samePixels } from './same-pixels';
import type { StudioArt } from './studio-art.type';

type PoseStatus = 'game' | 'edited' | 'done';

type PoseStatusParams = { target: SpriteTargetRecord; pose: TargetPose; draft: StudioArt; saved: StudioArt; game: StudioArt };

const poseStatus = ({ target, pose, draft, saved, game }: PoseStatusParams): PoseStatus => {
  const cells = pose.parts.flatMap((part) => partPlacements(target, part)).map((placement) => placement.cell);
  const paletteOf = paletteOfCell(target);
  const differs = (other: StudioArt): boolean => cells.some((cell) => {
    const row = paletteOf(cell);
    return !samePixels(draft.cells[cell], other.cells[cell]) || !samePixels(draft.rows[row], other.rows[row]);
  });
  if (differs(saved)) return 'edited';
  return differs(game) ? 'done' : 'game';
};

export { poseStatus };

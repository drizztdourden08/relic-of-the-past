/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { poseLayout } from '../picture/pose-layout';
import { sheetLayout } from '../picture/sheet-layout';
import { BXEL_SHEET } from './bxel.constants';
import type { BxelPicture } from './bxel.type';

const picturesOfTarget = (target: SpriteTargetRecord): BxelPicture[] => {
  const drawn = target.poses.filter(({ parts }) => parts.length > 0);
  if (drawn.length === 0) return [{ ...BXEL_SHEET, layout: sheetLayout(target) }];
  return drawn.map((pose) => ({ pose: pose.id, label: pose.label, layout: poseLayout(target, pose) }));
};

export { picturesOfTarget };

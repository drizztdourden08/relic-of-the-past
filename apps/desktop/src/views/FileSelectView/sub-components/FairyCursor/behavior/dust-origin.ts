/* @layer renderer-hud @kind logic */
import type { FairyFoot, FairyFrame, FairyProps } from '../FairyCursor.type';
import { ORB_COLORS } from '../FairyCursor.constants';
import { orbRadius } from './orb-radius';

const dustOrigin = (frame: FairyFrame | undefined, box: FairyProps['rect'], glowing: boolean): FairyFoot => {
  const foot = frame?.foot;
  if (foot && !glowing) return { x: foot.x * box.w, y: foot.y * box.h, colors: foot.colors };
  return { x: 0, y: orbRadius(box.w) * 1.35, colors: foot?.colors ?? ORB_COLORS };
};

export { dustOrigin };

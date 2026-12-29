/* @layer renderer-components @kind logic */
import { viewOrigin } from '@rotp/game-core';
import type { ViewportInfo } from '@rotp/game-core';
import { BODY_MIDDLE_PX, HEAD_ABOVE_PX } from '../PlayerNames.constants';
import type { PlayerNamesProps } from '../PlayerNames.type';

const placeName = (spot: { x: number; y: number }, vp: ViewportInfo, { width, height }: PlayerNamesProps): { x: number; y: number } | null => {
  const { viewLeft, viewTop } = viewOrigin(vp);
  const x = spot.x + BODY_MIDDLE_PX - viewLeft;
  const y = spot.y + BODY_MIDDLE_PX - viewTop;
  const isInPicture = x >= vp.blackLeft && x < vp.snesWidth - vp.blackRight && y >= vp.blackTop && y < vp.snesHeight - vp.blackBottom;
  if (!isInPicture) return null;
  return { x: x * (width / vp.snesWidth), y: (y - BODY_MIDDLE_PX - HEAD_ABOVE_PX) * (height / vp.snesHeight) };
};

export { placeName };

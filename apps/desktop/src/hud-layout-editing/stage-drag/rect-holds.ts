/* @layer renderer-components @kind logic */
import type { Rect } from '@rotp/hud';
import type { StagePoint } from './stage-drag.type';

const rectHolds = (rect: Rect, point: StagePoint): boolean =>
  point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h;

export { rectHolds };

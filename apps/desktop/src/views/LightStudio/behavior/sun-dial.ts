/* @layer renderer-components @kind logic */
import { SUN_MARGIN_PX, SUN_RADIUS_PX } from '../LightStudio.constants';
import type { StagePoint } from './light-studio.type';

const HIGHEST = 90;
const LOWEST = 8;
const TURN = Math.PI / 180;

const middleOf = (stage: { width: number }): StagePoint => ({ x: stage.width - SUN_MARGIN_PX, y: SUN_MARGIN_PX });

const sunDial = {
  middle: middleOf,
  place: (stage: { width: number }, sun: { direction: number; elevation: number }): StagePoint => {
    const { x, y } = middleOf(stage);
    const away = ((HIGHEST - sun.elevation) / HIGHEST) * SUN_RADIUS_PX;
    return { x: x + Math.cos(sun.direction * TURN) * away, y: y + Math.sin(sun.direction * TURN) * away };
  },
  holds: (stage: { width: number }, at: StagePoint): boolean => {
    const { x, y } = middleOf(stage);
    return Math.hypot(at.x - x, at.y - y) <= SUN_RADIUS_PX + 6;
  },
  read: (stage: { width: number }, at: StagePoint): { direction: number; elevation: number } => {
    const { x, y } = middleOf(stage);
    const away = Math.min(SUN_RADIUS_PX, Math.hypot(at.x - x, at.y - y));
    return {
      direction: Math.round((Math.atan2(at.y - y, at.x - x) / TURN + 360) % 360),
      elevation: Math.round(Math.max(LOWEST, HIGHEST - (away / SUN_RADIUS_PX) * HIGHEST)),
    };
  },
};

export { sunDial };

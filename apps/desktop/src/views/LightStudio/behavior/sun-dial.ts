/* @layer renderer-components @kind logic */
import { DEGREE, SUN_HIGHEST, SUN_LOWEST, SUN_MARGIN_PX, SUN_RADIUS_PX } from '../LightStudio.constants';
import type { StagePoint } from './light-studio.type';

const middleOf = (stage: { width: number }): StagePoint => ({ x: stage.width - SUN_MARGIN_PX, y: SUN_MARGIN_PX });

const sunDial = {
  middle: middleOf,
  place: (stage: { width: number }, sun: { direction: number; elevation: number }): StagePoint => {
    const { x, y } = middleOf(stage);
    const away = ((SUN_HIGHEST - sun.elevation) / SUN_HIGHEST) * SUN_RADIUS_PX;
    return { x: x + Math.cos(sun.direction * DEGREE) * away, y: y + Math.sin(sun.direction * DEGREE) * away };
  },
  holds: (stage: { width: number }, at: StagePoint): boolean => {
    const { x, y } = middleOf(stage);
    return Math.hypot(at.x - x, at.y - y) <= SUN_RADIUS_PX + 6;
  },
  read: (stage: { width: number }, at: StagePoint): { direction: number; elevation: number } => {
    const { x, y } = middleOf(stage);
    const away = Math.min(SUN_RADIUS_PX, Math.hypot(at.x - x, at.y - y));
    return {
      direction: Math.round((Math.atan2(at.y - y, at.x - x) / DEGREE + 360) % 360),
      elevation: Math.round(Math.max(SUN_LOWEST, SUN_HIGHEST - (away / SUN_RADIUS_PX) * SUN_HIGHEST)),
    };
  },
};

export { sunDial };

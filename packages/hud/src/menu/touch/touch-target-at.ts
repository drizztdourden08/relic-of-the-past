/* @layer shared-hud @kind logic */
import type { Rect } from '../../layouts/geometry.type';
import { touchAreas } from './touch-areas';
import type { HudTouchReading, HudTouchTarget } from './touch-target.type';

const awayFrom = ({ x, y, w, h }: Rect, point: HudTouchReading['point']): number => Math.hypot(
  Math.max(x - point.x, 0, point.x - x - w), Math.max(y - point.y, 0, point.y - y - h),
);

const touchTargetAt = ({ menu, placed, point, reach, kinds }: HudTouchReading): HudTouchTarget | null => {
  const near = touchAreas(menu, placed)
    .filter(({ target }) => kinds.includes(target.kind))
    .map(({ rect, target }) => ({ target, away: awayFrom(rect, point), area: rect.w * rect.h }))
    .filter(({ away }) => away <= reach)
    .sort((a, b) => a.away - b.away || a.area - b.area);
  return near[0]?.target ?? null;
};

export { touchTargetAt };

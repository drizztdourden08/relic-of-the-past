/* @layer renderer-hud @kind logic */
import { touchTargetAt } from '@rotp/hud';
import type { HudTouchTarget } from '@rotp/hud';
import { SPOT_REACH_PX } from './menu-touch.constants';
import type { MenuTouchInput, Spot, TouchSearch } from './menu-touch.type';

const targetUnder = (
  { x, y }: Spot, { kinds, reach, onButtons }: TouchSearch, input: MenuTouchInput,
): HudTouchTarget | null => {
  const { menu, placed, scale, spots, containerRef } = input;
  const box = containerRef.current?.getBoundingClientRect();
  if (!box) return null;
  const point = { x: (x - box.left) / scale, y: (y - box.top) / scale };
  const button = onButtons && spots.find((spot) => (
    Math.hypot(spot.x - point.x, spot.y - point.y) <= spot.size / 2 + SPOT_REACH_PX / scale
  ));
  if (button) return { kind: 'slot', slot: button.slot };
  return touchTargetAt({ menu, placed, point, kinds, reach: reach / scale });
};

export { targetUnder };

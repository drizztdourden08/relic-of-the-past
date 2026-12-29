/* @layer renderer-hud @kind logic */
import { MOST_WHEEL, STILL_REACH, WHEEL_STEP } from './world-gestures.constants';
import type { GesturePoint, WorldControls, WorldGestures } from './world-gestures.type';

const middleOf = ([one, other]: readonly GesturePoint[]): { x: number; y: number; gap: number } => {
  if (!one) return { x: 0, y: 0, gap: 0 };
  if (!other) return { x: one.x, y: one.y, gap: 0 };
  return { x: (one.x + other.x) / 2, y: (one.y + other.y) / 2, gap: Math.hypot(one.x - other.x, one.y - other.y) };
};

const createWorldGestures = (controlsNow: () => WorldControls): WorldGestures => {
  const fingers = new Map<number, GesturePoint>();
  const walk = { far: 0 };
  const held = (): GesturePoint[] => [...fingers.values()].slice(0, 2);

  return {
    down: (point) => {
      if (fingers.size === 0) walk.far = 0;
      fingers.set(point.id, point);
      if (fingers.size > 1) walk.far = STILL_REACH + 1;
    },
    move: (point) => {
      if (!fingers.has(point.id)) return;
      const before = middleOf(held());
      fingers.set(point.id, point);
      const after = middleOf(held());
      walk.far += Math.hypot(after.x - before.x, after.y - before.y);
      if (before.gap > 0 && after.gap > 0) controlsNow().zoomBy(after.gap / before.gap, after.x, after.y);
      if (walk.far > STILL_REACH) controlsNow().moveBy(before.x - after.x, before.y - after.y);
    },
    up: (id) => {
      const point = fingers.get(id);
      fingers.delete(id);
      if (point && fingers.size === 0 && walk.far <= STILL_REACH) controlsNow().press(point.x, point.y);
    },
    wheel: (turn, x, y) => {
      const step = Math.max(-MOST_WHEEL, Math.min(MOST_WHEEL, turn));
      controlsNow().zoomBy(Math.exp(-step * WHEEL_STEP), x, y);
    },
  };
};

export { createWorldGestures };

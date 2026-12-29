/* @layer renderer-hud @kind logic */
import { EASE_MS, NEAR_SHARE } from '../HudMap.constants';
import type { MapSight } from '../HudMap.type';

const step = (from: number, to: number, share: number): number => (
  Math.abs(to - from) < Math.abs(to) * NEAR_SHARE + NEAR_SHARE ? to : from + (to - from) * share
);

const easedSight = (from: MapSight | null, to: MapSight, passed: number): MapSight => {
  if (!from) return to;
  const share = 1 - Math.exp(-passed / EASE_MS);
  return {
    x: step(from.x, to.x, share), y: step(from.y, to.y, share), scale: step(from.scale, to.scale, share), turn: to.turn,
  };
};

export { easedSight };

/* @layer renderer-hud @kind logic */
import { EASE_MS } from '../HudMap.constants';
import type { MapSight } from '../HudMap.type';

const NEAR = 0.002;

const step = (from: number, to: number, share: number): number => (
  Math.abs(to - from) < Math.abs(to) * NEAR + NEAR ? to : from + (to - from) * share
);

const easedSight = (from: MapSight | null, to: MapSight, passed: number): MapSight => {
  if (!from) return to;
  const share = 1 - Math.exp(-passed / EASE_MS);
  return {
    x: step(from.x, to.x, share), y: step(from.y, to.y, share), scale: step(from.scale, to.scale, share), turn: to.turn,
  };
};

export { easedSight };

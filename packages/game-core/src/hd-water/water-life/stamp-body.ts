/* @layer bridge-wasm @kind logic */
import { STAND_MS, standRing, SWIM_MS, swimWake, WALK_MS, walkSplash } from './splashes';
import { SLOW } from './water-life.constants';
import type { Body, BodyPast, StampLayer } from './water-life.type';

const stampBody = (layer: StampLayer, { x, foot, sunk, halfWidth, depth }: Body, { speed, way }: BodyPast, time: number): void => {
  const at = { layer, x: Math.round(x), y: Math.round(foot - sunk), radius: Math.min(16, Math.max(4, Math.round(halfWidth * 0.8))), way };
  if (speed < SLOW) standRing({ ...at, phase: Math.floor(time / STAND_MS) });
  else if (depth === 'shallow') walkSplash({ ...at, phase: Math.floor(time / WALK_MS) });
  else swimWake({ ...at, phase: Math.floor(time / SWIM_MS) });
};

export { stampBody };

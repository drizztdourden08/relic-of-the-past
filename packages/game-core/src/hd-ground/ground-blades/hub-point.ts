/* @layer bridge-wasm @kind logic */
import type { HubPoint, Point } from './ground-blades.type';
import { HUB, HUB_PART, HUB_SPIKES } from './hub-steps.constants';

const EVERY = Math.PI * 2 / HUB_SPIKES;

const bodyPart = (far: number): number => {
  if (far < HUB.bolt) return HUB_PART.bolt;
  return far < HUB.rim ? HUB_PART.face : HUB_PART.rim;
};

const hubPoint = ([x, y]: Point, turn: number): HubPoint => {
  const far = Math.hypot(x, y), angle = Math.atan2(y, x);
  if (far < HUB.body) return { part: bodyPart(far), angle };
  const axis = Math.round((angle - turn) / EVERY) * EVERY + turn, along = far * Math.cos(angle - axis), across = far * Math.sin(angle - axis);
  const share = (along - HUB.root) / (HUB.reach - HUB.root), wide = HUB.wide + (HUB.tip - HUB.wide) * share;
  return share <= 1 && Math.abs(across) < wide ? { part: HUB_PART.spike, angle: axis + (across < 0 ? -1 : 1) * Math.PI / 2 } : { part: HUB_PART.none, angle };
};

export { hubPoint };

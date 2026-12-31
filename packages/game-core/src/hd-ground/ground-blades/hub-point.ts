/* @layer bridge-wasm @kind logic */
import type { HubPoint, HubShape, Point } from './ground-blades.type';
import { HUB_PART, SPIKE_TURN } from './hub-steps.constants';

const bodyPart = (far: number, { bolt, rim }: HubShape): number => {
  if (far < bolt) return HUB_PART.bolt;
  return far < rim ? HUB_PART.face : HUB_PART.rim;
};

const hubPoint = ([x, y]: Point, turn: number, shape: HubShape): HubPoint => {
  const far = Math.hypot(x, y), angle = Math.atan2(y, x);
  if (far < shape.body) return { part: bodyPart(far, shape), angle };
  const spike = Math.round((angle - turn) / SPIKE_TURN), axis = spike * SPIKE_TURN + turn, along = far * Math.cos(angle - axis), across = far * Math.sin(angle - axis);
  const share = (along - shape.root) / ((spike % 2 === 0 ? shape.straight : shape.slanted) - shape.root), wide = shape.wide + (shape.tip - shape.wide) * share;
  return share <= 1 && Math.abs(across) < wide ? { part: HUB_PART.spike, angle: axis + (across < 0 ? -1 : 1) * Math.PI / 2 } : { part: HUB_PART.none, angle };
};

export { hubPoint };

/* @layer bridge-wasm @kind logic */
import type { HubPoint, HubStep, Point } from './ground-blades.type';
import { HUB_PART, SPINE } from './hub-steps.constants';

const isStraight = (aside: number, out: number, reach: number): boolean => aside === SPINE.aside && out > SPINE.root && out <= reach;

const angleOut = (x: number, y: number): number => (Math.abs(x) > Math.abs(y) ? Math.atan2(0, x) : Math.atan2(y, 0));

const hubPoint = ([x, y]: Point, { straight, slanted }: HubStep): HubPoint => {
  const wide = Math.abs(x), high = Math.abs(y), out = Math.max(wide, high), aside = Math.min(wide, high);
  if (out < SPINE.face) return { part: HUB_PART.face, angle: 0 };
  if (out < SPINE.core) return { part: HUB_PART.edge, angle: wide === high ? Math.atan2(y, x) : angleOut(x, y) };
  if (wide === high && out > SPINE.root && out <= slanted) return { part: HUB_PART.spine, angle: Math.atan2(y, x) };
  if (isStraight(aside, out, straight)) return { part: HUB_PART.spine, angle: angleOut(x, y) };
  return { part: Math.hypot(x, y) < SPINE.body ? HUB_PART.body : HUB_PART.none, angle: Math.atan2(y, x) };
};

export { hubPoint };

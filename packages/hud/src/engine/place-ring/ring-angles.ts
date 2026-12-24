/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { FULL_TURN, TOP_OF_RING } from './place-ring.constants';
import type { HudRingContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';

const ringAngles = (ring: HudRingContainer, count: number, ctx: MeasureContext): number[] => {
  const scope = ctx.scope ?? {};
  const start = resolveValue(ring.start ?? TOP_OF_RING, scope);
  const sweep = resolveValue(ring.sweep ?? FULL_TURN, scope);
  const steps = Math.abs(sweep) >= FULL_TURN ? count : count - 1;
  const step = steps > 0 ? sweep / steps : 0;
  return Array.from({ length: count }, (_unused, index) => start + step * index);
};

export { ringAngles };

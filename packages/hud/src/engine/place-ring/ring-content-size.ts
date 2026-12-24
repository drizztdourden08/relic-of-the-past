/* @layer shared-hud @kind logic */
import { resolveGap } from '../resolve-box';
import type { FlowItem } from '../flow';
import type { HudRingContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { Size } from '../../layouts/geometry.type';

const ringContentSize = (ring: HudRingContainer, items: readonly FlowItem[], ctx: MeasureContext): Size => {
  const widest = items.reduce((most, { size }) => Math.max(most, size.w), 0);
  const tallest = items.reduce((most, { size }) => Math.max(most, size.h), 0);
  if (items.length < 2) return { w: widest, h: tallest };
  const gap = resolveGap(ring, ctx);
  const spread = Math.sin(Math.PI / items.length);
  return { w: (widest + gap.x) / spread, h: (tallest + gap.y) / spread };
};

export { ringContentSize };

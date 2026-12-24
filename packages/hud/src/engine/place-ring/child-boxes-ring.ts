/* @layer shared-hud @kind logic */
import { insetsOf, paddedArea } from '../flow';
import { inOrder } from '../grid-cells';
import { inFlow } from '../in-flow';
import { measureBox } from '../measure/measure-box';
import { clampToBox } from '../resolve-box';
import { resolveExtent } from '../resolve-extent';
import { QUARTER_TURN, RADIANS_PER_DEGREE } from './place-ring.constants';
import { ringAngles } from './ring-angles';
import type { HudNode, HudRingContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { ChildBox } from '../place-flow.type';
import type { Rect, Size } from '../../layouts/geometry.type';

const sizeOf = (child: HudNode, available: Size, ctx: MeasureContext): Size => {
  const natural = measureBox(child, ctx);
  const w = resolveExtent(child.size?.w, natural.w, available.w, ctx);
  const h = resolveExtent(child.size?.h, natural.h, available.h, ctx);
  return {
    w: clampToBox(child, 'w', w === 'fill' ? natural.w : w, ctx),
    h: clampToBox(child, 'h', h === 'fill' ? natural.h : h, ctx),
  };
};

const childBoxesRing = (ring: HudRingContainer, box: Rect, unit: number, ctx: MeasureContext): ChildBox[] => {
  const area = paddedArea(ring.padding, box, unit);
  const available: Size = { w: area.w / unit, h: area.h / unit };
  const children = inOrder(ring.children).filter((child) => inFlow(child, ctx));
  const angles = ringAngles(ring, children.length, ctx);
  return children.map((node, index) => {
    const size = sizeOf(node, available, ctx);
    const margin = insetsOf(node.margin);
    const turn = ((angles[index] ?? 0) - QUARTER_TURN) * RADIANS_PER_DEGREE;
    const x = area.x + (area.w / 2) * (1 + Math.cos(turn)) + ((margin.left - margin.right - size.w) / 2) * unit;
    const y = area.y + (area.h / 2) * (1 + Math.sin(turn)) + ((margin.top - margin.bottom - size.h) / 2) * unit;
    return { node, box: { x, y, w: size.w * unit, h: size.h * unit } };
  });
};

export { childBoxesRing };

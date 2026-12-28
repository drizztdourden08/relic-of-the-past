/* @layer shared-hud @kind logic */
import { resolveScale } from '../resolve-box';
import { intrinsicSize } from '../intrinsic-size';
import { wrappedIn } from '../measure';
import { containRect } from './contain-rect';
import type { HudElement } from '../../types/hud-node';
import type { Rect } from '../../layouts/geometry.type';
import type { MeasureContext } from '../engine.type';
import type { PlaceFrame } from './place.type';

const alignedRect = (rect: Rect, { element }: HudElement, box: Rect): Rect => {
  if (element.type !== 'text') return rect;
  if (element.align === 'start') return { ...rect, x: box.x };
  return element.align === 'end' ? { ...rect, x: box.x + box.w - rect.w } : rect;
};

const artBox = (node: HudElement, { box, unit }: PlaceFrame, ctx: MeasureContext): { rect: Rect; scale: number } => {
  const intrinsic = intrinsicSize(node.element, ctx);
  const wraps = node.element.type === 'text' && node.element.wrap === true;
  if (wraps || intrinsic.w <= 0) {
    const { factor } = wrappedIn(node, box.w / unit, ctx) ?? { factor: 1 };
    return { rect: { ...box }, scale: unit * resolveScale(node, ctx) * factor };
  }
  const rect = containRect(intrinsic, box);
  return { rect: ctx.menu ? alignedRect(rect, node, box) : rect, scale: rect.w / intrinsic.w };
};

export { artBox };

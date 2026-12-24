/* @layer shared-hud @kind logic */
import { flowGaps, insetsOf, linesSize, toLines } from '../flow';
import { gridContentSize } from '../place-grid';
import { ringContentSize } from '../place-ring';
import { resolveGap } from '../resolve-box';
import { intrinsicSize } from '../intrinsic-size';
import { resolveTextContent, wrappedTextSize } from '../resolve-text';
import { flowItems } from './flow-items';
import { lineRoom } from './line-room';
import { textRoom } from './text-room';
import type { HudContainer, HudElement, HudNode } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { Size } from '../../layouts/geometry.type';

const innerSize = (node: HudContainer, ctx: MeasureContext): Size => {
  if (node.layout === 'grid') return gridContentSize(node, ctx);
  const items = flowItems(node, ctx);
  if (node.layout === 'ring') return ringContentSize(node, items, ctx);
  const row = node.direction === 'row';
  const gap = flowGaps(resolveGap(node, ctx), row);
  const lines = toLines(items, { row, mainGap: gap.main, wrap: node.wrap === true, available: lineRoom(node, ctx) });
  return linesSize(lines, row, gap.cross);
};

const elementSize = (node: HudElement, ctx: MeasureContext): Size => {
  const { element } = node;
  if (element.type !== 'text' || !element.wrap) return intrinsicSize(element, ctx);
  const scope = ctx.scope ?? {};
  return wrappedTextSize(resolveTextContent(element, scope, ctx.words), element, textRoom(node, ctx), scope);
};

const contentSize = (node: HudNode, ctx: MeasureContext): Size => {
  if (node.kind === 'element') return elementSize(node, ctx);
  const pad = insetsOf(node.padding);
  const inner = innerSize(node, ctx);
  return { w: inner.w + pad.left + pad.right, h: inner.h + pad.top + pad.bottom };
};

export { contentSize };

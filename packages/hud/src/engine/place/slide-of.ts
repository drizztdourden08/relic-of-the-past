/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import type { Rect } from '../../layouts/geometry.type';
import type { HudEnterExitTransition, HudScreenSide } from '../../types/hud-motion';
import type { HudNode } from '../../types/hud-node';
import type { MeasureContext, NodeSlide, Shift } from '../engine.type';

const wayOut = (side: HudScreenSide, { x, y, w, h }: Rect, view: Rect): number => {
  if (side === 'left') return x + w - view.x;
  if (side === 'right') return view.x + view.w - x;
  return side === 'top' ? y + h - view.y : view.y + view.h - y;
};

const shiftOf = (
  spec: HudEnterExitTransition | undefined, box: Rect, view: Rect, ctx: MeasureContext,
): Shift | undefined => {
  if (!spec?.properties.includes('position')) return undefined;
  const { from = 'top', distance } = spec;
  const by = distance === undefined ? wayOut(from, box, view) : resolveValue(distance, ctx.scope ?? {});
  if (from === 'left' || from === 'right') return { x: from === 'left' ? -by : by, y: 0 };
  return { x: 0, y: from === 'top' ? -by : by };
};

const slideOf = ({ transition }: HudNode, box: Rect, view: Rect, ctx: MeasureContext): NodeSlide | undefined => {
  const enter = shiftOf(transition?.enter, box, view, ctx);
  const exit = shiftOf(transition?.exit, box, view, ctx);
  return enter || exit ? { ...(enter ? { enter } : {}), ...(exit ? { exit } : {}) } : undefined;
};

export { slideOf };

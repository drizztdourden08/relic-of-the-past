/* @layer shared-hud @kind logic */
import { insetsOf } from '../flow';
import { resolveScale } from '../resolve-box';
import { pxOf } from './px-of';
import type { HudFlexContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';

const lineRoom = (node: HudFlexContainer, ctx: MeasureContext): number => {
  const row = node.direction === 'row';
  const own = pxOf(row ? node.size?.w : node.size?.h, ctx);
  const scale = resolveScale(node, ctx);
  if (own === undefined || scale <= 0) return Number.POSITIVE_INFINITY;
  const pad = insetsOf(node.padding);
  return own / scale - (row ? pad.left + pad.right : pad.top + pad.bottom);
};

export { lineRoom };

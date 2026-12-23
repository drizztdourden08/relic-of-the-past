/* @layer shared-hud @kind logic */
import { resolveBound, resolveScale } from '../resolve-box';
import { pxOf } from './px-of';
import type { HudNode } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';

const textRoom = (node: HudNode, ctx: MeasureContext): number | undefined => {
  const scale = resolveScale(node, ctx);
  if (scale <= 0) return undefined;
  const own = pxOf(node.size?.w, ctx);
  if (own !== undefined) return own / scale;
  if (node.size?.w !== undefined && node.size.w !== 'auto') return undefined;
  return resolveBound(node.max?.w, ctx, Infinity) / scale;
};

export { textRoom };

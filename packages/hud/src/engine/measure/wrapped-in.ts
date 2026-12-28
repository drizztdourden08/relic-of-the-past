/* @layer shared-hud @kind logic */
import { resolveScale } from '../resolve-box';
import { resolveTextContent, textLineHeight, wrapFit } from '../resolve-text';
import type { HudNode } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { WrappedIn } from './wrapped-in.type';

const wrappedIn = (node: HudNode, width: number, ctx: MeasureContext): WrappedIn | undefined => {
  if (node.kind !== 'element' || node.element.type !== 'text' || !node.element.wrap) return undefined;
  const { element } = node;
  const scope = ctx.scope ?? {};
  const scale = resolveScale(node, ctx);
  if (scale <= 0 || width <= 0) return undefined;
  const { count, factor } = wrapFit(resolveTextContent(element, scope, ctx.words), element, width / scale, scope);
  return { height: textLineHeight(element.face) * count * factor * scale, factor };
};

export { wrappedIn };

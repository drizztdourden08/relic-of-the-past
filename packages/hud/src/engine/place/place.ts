/* @layer shared-hud @kind logic */
import { resolveOpacity, resolveScale, resolveVisible } from '../resolve-box';
import { artBox } from './art-box';
import { childBoxesOf } from './child-boxes-of';
import { drawnBox } from './drawn-box';
import { isDimmed } from './is-dimmed';
import { ROOT_ENV } from './place.constants';
import { slideOf } from './slide-of';
import type { HudNode } from '../../types/hud-node';
import type { MeasureContext, PlacedNode } from '../engine.type';
import type { PlaceEnv, PlaceFrame } from './place.type';

const place = (
  node: HudNode,
  frame: PlaceFrame,
  ctx: MeasureContext,
  env: PlaceEnv = ROOT_ENV,
): PlacedNode[] => {
  const { box, unit, view = frame.box } = frame;
  if (!resolveVisible(node, ctx)) return [];
  const opacity = env.opacity * resolveOpacity(node, ctx);
  const dimmed = env.dimmed || isDimmed(node, ctx);

  const slidOver = (inner: readonly PlacedNode[]): Pick<PlacedNode, 'slide'> => {
    const slide = node.transition && slideOf(node, drawnBox(node, box, inner), view, ctx);
    return slide ? { slide } : {};
  };

  if (node.kind === 'element') {
    return [{ id: node.id, node, ...artBox(node, frame, ctx), opacity, dimmed, ...slidOver([]) }];
  }

  const scale = unit * resolveScale(node, ctx);
  const child: PlaceEnv = { opacity, dimmed };
  const inner = childBoxesOf(node, box, scale, ctx)
    .flatMap((placed) => place(placed.node, { box: placed.box, unit: scale, view }, ctx, child));
  return [{ id: node.id, node, rect: { ...box }, scale, opacity, dimmed, ...slidOver(inner) }, ...inner];
};

export { place };

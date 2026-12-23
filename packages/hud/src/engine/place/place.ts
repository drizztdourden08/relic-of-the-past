/* @layer shared-hud @kind logic */
import { resolveOpacity, resolveScale, resolveVisible } from '../resolve-box';
import { artBox } from './art-box';
import { childBoxesOf } from './child-boxes-of';
import { isDimmed } from './is-dimmed';
import { ROOT_ENV } from './place.constants';
import type { HudNode } from '../../types/hud-node';
import type { MeasureContext, PlacedNode } from '../engine.type';
import type { PlaceEnv, PlaceFrame } from './place.type';

const place = (
  node: HudNode,
  frame: PlaceFrame,
  ctx: MeasureContext,
  env: PlaceEnv = ROOT_ENV,
): PlacedNode[] => {
  const { box, unit } = frame;
  if (!resolveVisible(node, ctx)) return [];
  const opacity = env.opacity * resolveOpacity(node, ctx);
  const dimmed = env.dimmed || isDimmed(node, ctx);

  if (node.kind === 'element') {
    return [{ id: node.id, node, ...artBox(node, frame, ctx), opacity, dimmed }];
  }

  const inner = unit * resolveScale(node, ctx);
  const child: PlaceEnv = { opacity, dimmed };
  return [
    { id: node.id, node, rect: { ...box }, scale: inner, opacity, dimmed },
    ...childBoxesOf(node, box, inner, ctx)
      .flatMap((placed) => place(placed.node, { box: placed.box, unit: inner }, ctx, child)),
  ];
};

export { place };

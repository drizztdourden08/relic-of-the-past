/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../engine/engine.type';
import type { Size } from '../layouts/geometry.type';
import { unionOf } from '../layouts/union-of';

const keptInView = (nodes: readonly PlacedNode[], button: PlacedNode, view: Size): PlacedNode[] => {
  const beside = nodes.filter(({ id, node }) => id !== button.id && node.kind === 'element').map(({ rect }) => rect);
  if (beside.length === 0) return [...nodes];
  const { x, w } = unionOf(beside);
  const by = x < 0 ? -x : Math.min(0, view.w - x - w);
  return nodes.map((placed) => (
    placed.id === button.id ? placed : { ...placed, rect: { ...placed.rect, x: placed.rect.x + by } }
  ));
};

export { keptInView };

/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../engine/engine.type';
import type { Size } from '../layouts/geometry.type';
import { unionOf } from '../layouts/union-of';
import { moveNodes } from './move-nodes';

const keptInView = (nodes: readonly PlacedNode[], button: PlacedNode, view: Size): PlacedNode[] => {
  const own = nodes.filter(({ id }) => id === button.id);
  const beside = nodes.filter(({ id }) => id !== button.id);
  const drawn = beside.filter(({ node }) => node.kind === 'element').map(({ rect }) => rect);
  if (drawn.length === 0) return [...nodes];
  const { x, y, w, h } = unionOf(drawn);
  const right = x + w;
  if (x >= 0 && right <= view.w) return [...nodes];
  const inner = { x: x < 0 ? right : x, y: y + h / 2 };
  const by = (x < 0 ? right : view.w - x) / w;
  return [...own, ...moveNodes(beside, { from: inner, to: inner, by })];
};

export { keptInView };

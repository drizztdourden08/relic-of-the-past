/* @layer shared-hud @kind logic */
import { idsWithin } from '../../engine/menu-pass/ids-within';
import type { PlacedNode } from '../../engine/engine.type';
import type { Rect } from '../../layouts/geometry.type';

const middleOf = ({ x, y, w, h }: Rect): { x: number; y: number } => ({ x: x + w / 2, y: y + h / 2 });

const carried = (placed: readonly PlacedNode[], follower: PlacedNode, over: Rect | undefined): PlacedNode[] => {
  const ids = idsWithin(follower.node);
  if (!over) return placed.filter(({ id }) => !ids.has(id));
  const from = middleOf(follower.rect);
  const to = middleOf(over);
  return placed.map((one) => (ids.has(one.id)
    ? { ...one, rect: { ...one.rect, x: one.rect.x + to.x - from.x, y: one.rect.y + to.y - from.y } }
    : one));
};

const followCursor = (placed: PlacedNode[], address: string | null): PlacedNode[] => {
  const over = placed.find(({ id }) => id === address)?.rect;
  return placed.filter(({ node }) => node.follows).reduce((all, follower) => carried(all, follower, over), placed);
};

export { followCursor };

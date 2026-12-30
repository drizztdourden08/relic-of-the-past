/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../engine/engine.type';
import type { Rect } from '../layouts/geometry.type';
import { BADGE_SHARE, INSIDE_SHARE, WORD_SHARE } from './touch-pad.constants';
import type { Corner, Spot } from './touch-pad.type';

const isInside = ({ x, y, w, h }: Rect, middle: Spot, reach: number): boolean => (
  Math.max(Math.abs(x + w / 2 - middle.x), Math.abs(y + h / 2 - middle.y)) <= reach * INSIDE_SHARE
);

const cornerFor = ({ node }: PlacedNode): Corner => {
  if (node.kind !== 'element' || node.element.type !== 'text') return { side: -1, room: BADGE_SHARE };
  const { value } = node.element;
  return typeof value === 'object' && 'words' in value ? { side: 0, room: WORD_SHARE } : { side: 1, room: 1 };
};

const keptInside = (nodes: readonly PlacedNode[], middle: Spot, reach: number): PlacedNode[] => nodes.map((placed) => {
  const { rect, scale, node } = placed;
  const { side, room } = cornerFor(placed);
  if (node.kind === 'container' || (side !== 0 && isInside(rect, middle, reach))) return placed;
  const by = Math.min(1, (reach * room) / rect.w);
  const w = rect.w * by;
  const h = rect.h * by;
  const x = middle.x + side * (reach - w / 2) - w / 2;
  const y = middle.y + side * (reach - h / 2) - h / 2;
  return { ...placed, rect: { x, y, w, h }, scale: scale * by };
});

export { keptInside };

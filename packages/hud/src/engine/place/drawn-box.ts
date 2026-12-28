/* @layer shared-hud @kind logic */
import type { Rect } from '../../layouts/geometry.type';
import type { HudNode } from '../../types/hud-node';
import type { PlacedNode } from '../engine.type';

const isDrawn = ({ kind, style }: HudNode): boolean => kind === 'element' || style !== undefined;

const drawnBox = (node: HudNode, box: Rect, inner: readonly PlacedNode[]): Rect => {
  const rects = inner.filter((placed) => isDrawn(placed.node)).map(({ rect }) => rect);
  if (isDrawn(node) || rects.length === 0) return box;
  const x = Math.min(...rects.map((rect) => rect.x));
  const y = Math.min(...rects.map((rect) => rect.y));
  return {
    x, y,
    w: Math.max(...rects.map((rect) => rect.x + rect.w)) - x,
    h: Math.max(...rects.map((rect) => rect.y + rect.h)) - y,
  };
};

export { drawnBox };

/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../engine/engine.type';
import type { Move } from './touch-pad.type';

const moveNodes = (nodes: readonly PlacedNode[], { from, to, by }: Move): PlacedNode[] => nodes.map((placed) => {
  const { x, y, w, h } = placed.rect;
  return {
    ...placed,
    rect: { x: to.x + (x - from.x) * by, y: to.y + (y - from.y) * by, w: w * by, h: h * by },
    scale: placed.scale * by,
  };
});

export { moveNodes };

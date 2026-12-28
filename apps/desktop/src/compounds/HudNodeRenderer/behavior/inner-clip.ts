/* @layer renderer-hud @kind logic */
import type { PlacedNode, Rect } from '@rotp/hud';
import type { DrawClip } from './drawn-node.type';

const overlap = (a: Rect, b: Rect): Rect => {
  const x = Math.max(a.x, b.x);
  const y = Math.max(a.y, b.y);
  return {
    x, y,
    w: Math.max(0, Math.min(a.x + a.w, b.x + b.w) - x),
    h: Math.max(0, Math.min(a.y + a.h, b.y + b.h) - y),
  };
};

const innerClip = ({ node, rect, scale }: PlacedNode, above: DrawClip | null): DrawClip | null => {
  const clips = node.kind === 'container' && (node.scroll !== undefined || node.style?.clip === true);
  if (!clips) return above;
  return { rect: above ? overlap(above.rect, rect) : rect, unit: scale, style: node.style };
};

export { innerClip };

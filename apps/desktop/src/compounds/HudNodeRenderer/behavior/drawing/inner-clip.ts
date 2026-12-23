/* @layer renderer-hud @kind logic */
import type { DrawClip, DrawnNode, HudRect } from './node-drawing.type';
import { seenRect } from './seen-rect';

const overlap = (a: HudRect, b: HudRect): HudRect => {
  const x = Math.max(a.x, b.x);
  const y = Math.max(a.y, b.y);
  return {
    x, y,
    w: Math.max(0, Math.min(a.x + a.w, b.x + b.w) - x),
    h: Math.max(0, Math.min(a.y + a.h, b.y + b.h) - y),
  };
};

const innerClip = ({ node, rect, draw }: DrawnNode): DrawClip | null => {
  const above = draw?.clip ?? null;
  if (!draw || node.kind !== 'container' || !(node.scroll || node.style?.clip)) return above;
  const seen = seenRect(rect, draw.zoom);
  return { rect: above ? overlap(above.rect, seen) : seen, radius: node.style?.radius, scope: draw.scope };
};

export { innerClip };

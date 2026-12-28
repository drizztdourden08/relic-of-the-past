/* @layer shared-hud @kind logic */
import type { Rect } from '../../layouts/geometry.type';
import type { HudPanelSide } from '../../types/hud-menu';

const anchorOf = (side: HudPanelSide, cell: Rect, edge: Rect | undefined): Rect => {
  if (!edge) return cell;
  if (side === 'up' || side === 'down') return { ...cell, y: edge.y, h: edge.h };
  return { ...cell, x: edge.x, w: edge.w };
};

export { anchorOf };

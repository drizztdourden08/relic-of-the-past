/* @layer renderer-components @kind logic */
import { gridCellRects } from '@rotp/hud';
import type { HudGridContainer, MeasureContext, PlacedNode } from '@rotp/hud';
import type { TrackHandle } from './grid-handles.type';

const trackHandles = (host: PlacedNode, ctx: MeasureContext): TrackHandle[] => {
  const node = host.node as HudGridContainer;
  const cells = gridCellRects(node, host.rect, host.scale, ctx).filter((cell) => !cell.implicit);
  const unit = host.scale > 0 ? host.scale : 1;
  const columns = cells.filter((cell) => cell.row === 1 && cell.column <= node.columns.length).map((cell): TrackHandle => ({
    axis: 'columns',
    index: cell.column - 1,
    line: { x: cell.rect.x + cell.rect.w, y: host.rect.y, w: 0, h: host.rect.h },
    size: cell.rect.w / unit,
  }));
  const rows = cells.filter((cell) => cell.column === 1 && cell.row <= (node.rows?.length ?? 0)).map((cell): TrackHandle => ({
    axis: 'rows',
    index: cell.row - 1,
    line: { x: host.rect.x, y: cell.rect.y + cell.rect.h, w: host.rect.w, h: 0 },
    size: cell.rect.h / unit,
  }));
  return [...columns, ...rows];
};

export { trackHandles };

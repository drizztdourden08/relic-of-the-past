/* @layer renderer-components @kind logic */
import { gridCellRects } from '@rotp/hud';
import { rectHolds } from '../stage-drag';
import type { HudGridContainer } from '@rotp/hud';
import type { SpanInput, SpanTarget } from './grid-handles.type';

const spanAt = (input: SpanInput): SpanTarget | null => {
  const { host, child, ctx, point } = input;
  const cells = gridCellRects(host.node as HudGridContainer, host.rect, host.scale, ctx);
  const corner = { x: child.rect.x, y: child.rect.y };
  const place = child.node.place;
  const from = cells.find((cell) => cell.column === place?.column && cell.row === place?.row)
    ?? cells.find((cell) => rectHolds(cell.rect, corner));
  const to = cells.find((cell) => rectHolds(cell.rect, point));
  if (!from || !to) return null;
  const right = Math.max(from.rect.x + from.rect.w, to.rect.x + to.rect.w);
  const bottom = Math.max(from.rect.y + from.rect.h, to.rect.y + to.rect.h);
  return {
    place: {
      ...place,
      column: from.column,
      row: from.row,
      colSpan: Math.max(1, to.column - from.column + 1),
      rowSpan: Math.max(1, to.row - from.row + 1),
    },
    mark: { x: from.rect.x, y: from.rect.y, w: right - from.rect.x, h: bottom - from.rect.y },
  };
};

export { spanAt };

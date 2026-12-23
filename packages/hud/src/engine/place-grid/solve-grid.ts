/* @layer shared-hud @kind logic */
import {
  assignCells, inOrder, naturalPerTrack, offsetsOf, rowCountOf, sizeTracks, tracksOf,
} from '../grid-cells';
import { paddedArea } from '../flow';
import { inFlow } from '../in-flow';
import { resolveGap } from '../resolve-box';
import type { HudGridContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { Rect } from '../../layouts/geometry.type';

const solveGrid = (container: HudGridContainer, box: Rect, unit: number, ctx: MeasureContext) => {
  const area = paddedArea(container.padding, box, unit);
  const visible = inOrder(container.children).filter((child) => inFlow(child, ctx));
  const cells = assignCells(visible, Math.max(1, container.columns.length));
  const { columns, rows: rowTracks } = tracksOf(container, rowCountOf(cells.values()));
  const gap = resolveGap(container, ctx);
  const colNatural = naturalPerTrack(columns.length, cells, 'column', ctx);
  const rowNatural = naturalPerTrack(rowTracks.length, cells, 'row', ctx);
  const colSizes = sizeTracks({ tracks: columns, natural: colNatural, available: area.w / unit, gap: gap.x }, ctx);
  const rowSizes = sizeTracks({ tracks: rowTracks, natural: rowNatural, available: area.h / unit, gap: gap.y }, ctx);
  return {
    area, visible, cells, gap, colSizes, rowSizes,
    colOffsets: offsetsOf(colSizes, gap.x),
    rowOffsets: offsetsOf(rowSizes, gap.y),
  };
};

export { solveGrid };

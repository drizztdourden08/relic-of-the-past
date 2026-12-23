/* @layer renderer-components @kind logic */
import { gridCellRects } from '@rotp/hud';
import { refusalFor } from '../drop-intent';
import { siteOf, walkNodes } from '../node-edits';
import { containerUnder } from './container-under';
import { flexSlotAt } from './flex-slot-at';
import { offsetDrop } from './offset-drop';
import { rectHolds } from './rect-holds';
import type { HudContainer, HudGridContainer, PlacedNode, Rect } from '@rotp/hud';
import type { DropTarget, StageDrop, StageDropInput } from './stage-drag.type';

const centreOf = (rect: Rect) => ({ x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 });

const gridTarget = (input: StageDropInput, host: PlacedNode, source: PlacedNode): DropTarget | null => {
  const { point, ctx, sourceId } = input;
  const node = host.node as HudGridContainer;
  const cell = gridCellRects(node, host.rect, host.scale, ctx).find((entry) => rectHolds(entry.rect, point));
  if (!cell) return null;
  const onto = node.children.find((child) =>
    child.id !== sourceId && child.place?.column === cell.column && child.place?.row === cell.row);
  const place = { ...source.node.place, column: cell.column, row: cell.row };
  return {
    intent: { kind: 'grid', parentId: host.id, place, onto: onto?.id ?? null },
    mark: cell.rect,
    tone: 'cell',
    isHome: rectHolds(cell.rect, centreOf(source.rect)),
  };
};

const flexTarget = (input: StageDropInput, host: PlacedNode, homeIndex: number): DropTarget => {
  const slot = flexSlotAt(host, input.placed, input.point, input.sourceId);
  return {
    intent: { kind: 'flex', parentId: host.id, index: slot.index },
    mark: slot.line,
    tone: 'line',
    isHome: slot.index === homeIndex,
  };
};

const targetOn = (input: StageDropInput, host: PlacedNode, source: PlacedNode, homeIndex: number): DropTarget | null => {
  const isGrid = host.node.kind === 'container' && host.node.layout === 'grid';
  return isGrid ? gridTarget(input, host, source) : flexTarget(input, host, homeIndex);
};

const settled = (input: StageDropInput, host: PlacedNode, target: DropTarget): StageDrop => {
  const place = target.intent.kind === 'grid' ? target.intent.place : undefined;
  const stop = refusalFor(input.doc, [input.sourceId], host.id, place);
  if (!stop) return { kind: 'slot', tone: target.tone, intent: target.intent, mark: target.mark };
  return {
    kind: 'slot',
    tone: 'refused',
    intent: { kind: 'refused', reason: stop.reason, parentId: host.id, nodeId: stop.nodeId },
    mark: host.rect,
  };
};

const stageDropAt = (input: StageDropInput): StageDrop | null => {
  const { doc, placed, sourceId, point, delta, loose } = input;
  const site = siteOf(doc, sourceId);
  const source = placed.find((entry) => entry.id === sourceId);
  if (!site?.parent || !source) return null;
  const own = new Set(walkNodes({ ...doc, screen: site.node as HudContainer }).map((entry) => entry.node.id));
  const host = containerUnder(placed, point, own);
  const target = host ? targetOn(input, host, source, site.index) : null;
  if (!host || !target) return null;
  if (host.id === site.parent.id && target.isHome) return offsetDrop({ source, host, placed, delta, loose });
  return settled(input, host, target);
};

export { stageDropAt };

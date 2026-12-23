/* @layer renderer-components @kind logic */
import type { HudContainer, PlacedNode, Rect } from '@rotp/hud';
import type { FlexSlotAt, SlotSpan, StagePoint } from './stage-drag.type';

const spansOf = (
  host: HudContainer, placed: readonly PlacedNode[], sourceId: string, isRow: boolean,
): SlotSpan[] =>
  host.children
    .filter((child) => child.id !== sourceId)
    .flatMap((child, at) => {
      const rect = placed.find((entry) => entry.id === child.id)?.rect;
      if (!rect) return [];
      const start = isRow ? rect.x : rect.y;
      return [{ at, start, end: start + (isRow ? rect.w : rect.h) }];
    });

const edgeBetween = (before: SlotSpan | undefined, after: SlotSpan | undefined, fallback: number): number => {
  if (before && after) return (before.end + after.start) / 2;
  return before?.end ?? after?.start ?? fallback;
};

const flexSlotAt = (
  host: PlacedNode, placed: readonly PlacedNode[], point: StagePoint, sourceId: string,
): FlexSlotAt => {
  const node = host.node as HudContainer;
  const isRow = node.layout !== 'grid' && node.direction === 'row';
  const spans = spansOf(node, placed, sourceId, isRow);
  const along = isRow ? point.x : point.y;
  const passed = spans.filter((span) => (span.start + span.end) / 2 < along);
  const before = passed.at(-1);
  const after = spans[passed.length];
  const edge = edgeBetween(before, after, isRow ? host.rect.x : host.rect.y);
  const line: Rect = isRow
    ? { x: edge, y: host.rect.y, w: 0, h: host.rect.h }
    : { x: host.rect.x, y: edge, w: host.rect.w, h: 0 };
  return { index: before ? before.at + 1 : 0, line };
};

export { flexSlotAt };

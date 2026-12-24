/* @layer shared-hud @kind logic */
import { holdsCursor } from './holds-cursor';
import type { MenuCursor } from '../engine.type';
import type { ChildBox } from '../place-flow.type';
import type { Rect } from '../../layouts/geometry.type';
import type { Span } from './scrolled.type';

const spanOf = ({ x, y, w, h }: Rect, axis: 'x' | 'y'): Span => (
  axis === 'x' ? { from: x, to: x + w } : { from: y, to: y + h }
);

const shiftFor = (content: Span, room: Span, target: Span | null): number => {
  const atStart = room.from - content.from;
  if (!target) return atStart;
  const centred = (room.from + room.to - target.from - target.to) / 2;
  return Math.max(room.to - content.to, Math.min(atStart, centred));
};

const moved = (box: Rect, axis: 'x' | 'y', by: number): Rect => (
  axis === 'x' ? { ...box, x: box.x + by } : { ...box, y: box.y + by }
);

const scrolled = (
  boxes: ChildBox[], area: Rect, axis: 'x' | 'y', cursor: MenuCursor | undefined,
): ChildBox[] => {
  const spans = boxes.map(({ box }) => spanOf(box, axis));
  const room = spanOf(area, axis);
  const content: Span = {
    from: Math.min(...spans.map(({ from }) => from)), to: Math.max(...spans.map(({ to }) => to)),
  };
  if (boxes.length === 0 || content.to - content.from <= room.to - room.from) return boxes;
  const held = cursor ? boxes.findIndex(({ node }) => holdsCursor(node, cursor)) : -1;
  const by = shiftFor(content, room, spans[held] ?? null);
  return boxes.map(({ node, box }) => ({ node, box: moved(box, axis, by) }));
};

export { scrolled };

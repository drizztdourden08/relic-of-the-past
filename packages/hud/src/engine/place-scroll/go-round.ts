/* @layer shared-hud @kind logic */
import { holdsCursor } from './holds-cursor';
import { moved } from './moved';
import { spanOf } from './span-of';
import type { ChildBox } from '../place-flow.type';
import type { GoRound } from './scrolled.type';

const goRound = (boxes: ChildBox[], { area, axis, cursor, gap }: GoRound): ChildBox[] => {
  const spans = boxes.map(({ box }) => spanOf(box, axis));
  const first = spans[0];
  const last = spans.at(-1);
  if (!first || !last) return boxes;
  const room = spanOf(area, axis);
  const turn = last.to - first.from + gap;
  const held = spans[cursor ? boxes.findIndex(({ node }) => holdsCursor(node, cursor)) : 0] ?? first;
  const middle = (held.from + held.to) / 2;
  const centring = (room.from + room.to) / 2 - middle;
  return boxes.flatMap(({ node, box }) => {
    const { from, to } = spanOf(box, axis);
    const away = (from + to) / 2 - middle;
    const by = centring - turn * Math.round(away / turn);
    return to + by > room.from && from + by < room.to ? [{ node, box: moved(box, axis, by) }] : [];
  });
};

export { goRound };

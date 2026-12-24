/* @layer renderer-components @kind logic */
import { offsetOf, withOffset } from '../offset';
import { snapShift } from './snap-shift';
import type { HudContainer, Rect } from '@rotp/hud';
import type { OffsetDropInput, StageDrop } from './stage-drag.type';

const neighboursOf = (input: OffsetDropInput): Rect[] => {
  const { source, host, placed } = input;
  const ids = new Set((host.node as HudContainer).children.map((child) => child.id));
  const siblings = placed.filter((entry) => ids.has(entry.id) && entry.id !== source.id).map((entry) => entry.rect);
  return [host.rect, ...siblings];
};

const offsetDrop = (input: OffsetDropInput): StageDrop => {
  const { source, host, delta, loose } = input;
  const unit = host.scale > 0 ? host.scale : 1;
  const guides = loose ? [] : neighboursOf(input);
  const { rect } = source;
  const snapX = snapShift(rect.x + delta.x, rect.w, guides.map((guide) => [guide.x, guide.w] as const));
  const snapY = snapShift(rect.y + delta.y, rect.h, guides.map((guide) => [guide.y, guide.h] as const));
  const move = { x: Math.round((delta.x + snapX) / unit), y: Math.round((delta.y + snapY) / unit) };
  const held = offsetOf(source.node.margin);
  const offset = { x: held.x + move.x, y: held.y + move.y };
  return {
    kind: 'offset',
    tone: 'offset',
    margin: withOffset(source.node.margin, offset),
    mark: { ...rect, x: rect.x + move.x * unit, y: rect.y + move.y * unit },
    offset,
  };
};

export { offsetDrop };

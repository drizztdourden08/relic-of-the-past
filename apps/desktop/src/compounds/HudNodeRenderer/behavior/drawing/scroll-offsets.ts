/* @layer renderer-hud @kind logic */
import type { HudPoint, HudRect, TreeEntry } from './node-drawing.type';

const span = (start: number, size: number, boxStart: number, boxSize: number): number => {
  if (size >= boxSize || start < boxStart) return boxStart - start;
  return Math.min(0, boxStart + boxSize - (start + size));
};

const offsetInto = (target: HudRect, box: HudRect, axis: 'x' | 'y'): HudPoint => (
  axis === 'x'
    ? { x: span(target.x, target.w, box.x, box.w), y: 0 }
    : { x: 0, y: span(target.y, target.h, box.y, box.h) }
);

const scrollOffsets = (tree: readonly TreeEntry[], focus: string | null | undefined): ReadonlyMap<number, HudPoint> => {
  const offsets = new Map<number, HudPoint>();
  const focused = focus ? tree.find(({ placed }) => placed.id === focus) : undefined;
  if (!focused) return offsets;

  let target = focused.placed.rect;
  let index = focused.parent;
  while (index >= 0) {
    const { placed, parent } = tree[index];
    const axis = placed.node.kind === 'container' ? placed.node.scroll : undefined;
    if (axis) {
      const offset = offsetInto(target, placed.rect, axis);
      offsets.set(index, offset);
      target = { ...target, x: target.x + offset.x, y: target.y + offset.y };
    }
    index = parent;
  }
  return offsets;
};

export { scrollOffsets };

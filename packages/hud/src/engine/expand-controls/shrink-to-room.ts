/* @layer shared-hud @kind logic */
import { pxOf } from '../measure/px-of';
import type { HudContainer } from '../../types/hud-node';
import type { Size } from '../../layouts/geometry.type';
import type { Scope } from '../engine.type';

const sizeOf = ({ size, children, gap }: HudContainer, scope: Scope): Size => {
  const w = pxOf(size?.w, { scope });
  const h = pxOf(size?.h, { scope });
  if (w !== undefined && h !== undefined) return { w, h };
  const inside = children.flatMap((child) => (child.kind === 'container' ? [sizeOf(child, scope)] : []));
  const between = typeof gap === 'object' && 'x' in gap && typeof gap.x === 'number' ? gap.x : 0;
  return {
    w: inside.reduce((sum, one) => sum + one.w + between, -between), h: Math.max(0, ...inside.map((one) => one.h)),
  };
};

const shrinkToRoom = (rows: readonly HudContainer[], gap: number, room: Size, scope: Scope): number => {
  const sizes = rows.map((row) => {
    const { w, h } = sizeOf(row, scope);
    return { w, h: h + (row.margin?.top ?? 0) };
  });
  const w = Math.max(0, ...sizes.map((one) => one.w));
  const h = sizes.reduce((sum, one) => sum + one.h + gap, -gap);
  return Math.min(1, room.w > 0 && w > 0 ? room.w / w : 1, room.h > 0 && h > 0 ? room.h / h : 1);
};

export { shrinkToRoom };

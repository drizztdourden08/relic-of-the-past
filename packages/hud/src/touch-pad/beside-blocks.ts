/* @layer shared-hud @kind logic */
import type { Rect } from '../layouts/geometry.type';
import { BLOCK_GAP } from './touch-pad.constants';
import type { Side } from './touch-pad.type';

const isOver = (a: Rect, b: Rect): boolean => a.x < b.x + b.w + BLOCK_GAP && b.x < a.x + a.w + BLOCK_GAP
  && a.y < b.y + b.h && b.y < a.y + a.h;

const besideBlocks = (box: Rect, side: Side, blocks: readonly Rect[]): number => {
  if (side === 'middle') return box.x;
  const inward = side === 'start' ? 1 : -1;
  return [...blocks].sort((a, b) => (a.x - b.x) * inward).reduce((x, block) => {
    if (!isOver({ ...box, x }, block)) return x;
    return side === 'start' ? block.x + block.w + BLOCK_GAP : block.x - BLOCK_GAP - box.w;
  }, box.x);
};

export { besideBlocks };

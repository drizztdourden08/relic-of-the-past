/* @layer shared-hud @kind logic */
import type { Rect } from '../layouts/geometry.type';
import { BLOCK_GAP } from './touch-pad.constants';

const isOver = (a: Rect, b: Rect): boolean => a.x < b.x + b.w + BLOCK_GAP && b.x < a.x + a.w + BLOCK_GAP
  && a.y < b.y + b.h && b.y < a.y + a.h;

export { isOver };

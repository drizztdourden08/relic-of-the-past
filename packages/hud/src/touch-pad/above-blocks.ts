/* @layer shared-hud @kind logic */
import type { Rect } from '../layouts/geometry.type';
import { isOver } from './is-over';
import { BLOCK_GAP } from './touch-pad.constants';

const aboveBlocks = (box: Rect, blocks: readonly Rect[]): number => blocks
  .filter((block) => isOver(box, block))
  .reduce((y, block) => Math.min(y, block.y - BLOCK_GAP - box.h), box.y);

export { aboveBlocks };

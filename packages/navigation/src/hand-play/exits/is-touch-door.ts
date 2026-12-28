/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { BLOCK_CELLS, BLOCKS_PER_ROW, TOUCH_DOOR_LEFT, TOUCH_DOOR_RIGHT } from './entry-lanes.constants';
import type { OutdoorView } from '../hand-play.type';

const isTouchDoor = (tile: GridPos, { blocks }: OutdoorView): boolean => {
  const below = (tile.row / BLOCK_CELLS + 1) * BLOCKS_PER_ROW + tile.col / BLOCK_CELLS;
  return TOUCH_DOOR_LEFT.has(blocks[below] ?? 0) || TOUCH_DOOR_RIGHT.has(blocks[below + 1] ?? 0);
};

export { isTouchDoor };

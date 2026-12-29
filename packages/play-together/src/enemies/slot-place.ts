/* @layer shared-together @kind logic */
import { COLUMN, SLOTS } from './enemies.constants';

const at = (block: Uint8Array, column: number, slot: number): number => block[column * SLOTS + slot] ?? 0;

const slotPlace = (block: Uint8Array, slot: number): { x: number; y: number } | null => {
  if (at(block, COLUMN.state, slot) === 0) return null;
  return {
    x: at(block, COLUMN.xLow, slot) | (at(block, COLUMN.xHigh, slot) << 8),
    y: at(block, COLUMN.yLow, slot) | (at(block, COLUMN.yHigh, slot) << 8),
  };
};

export { slotPlace };

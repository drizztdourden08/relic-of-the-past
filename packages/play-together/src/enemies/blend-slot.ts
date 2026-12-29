/* @layer shared-together @kind logic */
import { COLUMN, FAR_JUMP, MOVING, SLOTS } from './enemies.constants';

const blendWord = (block: Uint8Array, slot: number, next: Uint8Array, [low, high]: readonly [number, number], part: number): void => {
  const value = (block[low * SLOTS + slot] ?? 0) | ((block[high * SLOTS + slot] ?? 0) << 8);
  const goal = (next[MOVING.indexOf(low)] ?? 0) | ((next[MOVING.indexOf(high)] ?? 0) << 8);
  if (Math.abs(goal - value) > FAR_JUMP) return;
  const blended = Math.round(value + (goal - value) * part);
  block[low * SLOTS + slot] = blended & 0xff;
  block[high * SLOTS + slot] = blended >> 8;
};

const blendSlot = (block: Uint8Array, slot: number, next: Uint8Array, part: number): void => {
  blendWord(block, slot, next, [COLUMN.xLow, COLUMN.xHigh], part);
  blendWord(block, slot, next, [COLUMN.yLow, COLUMN.yHigh], part);
};

export { blendSlot };

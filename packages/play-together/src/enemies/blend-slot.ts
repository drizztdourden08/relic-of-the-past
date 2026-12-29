/* @layer shared-together @kind logic */
import { COLUMN, FAR_JUMP, MOVING, SLOTS } from './enemies.constants';
import type { Goal } from './enemies.type';

const blendWord = (block: Uint8Array, slot: number, { bytes, part }: Goal, [low, high]: readonly [number, number]): void => {
  const value = (block[low * SLOTS + slot] ?? 0) | ((block[high * SLOTS + slot] ?? 0) << 8);
  const wanted = (bytes[MOVING.indexOf(low)] ?? 0) | ((bytes[MOVING.indexOf(high)] ?? 0) << 8);
  if (Math.abs(wanted - value) > FAR_JUMP) return;
  const blended = Math.round(value + (wanted - value) * part);
  block[low * SLOTS + slot] = blended & 0xff;
  block[high * SLOTS + slot] = blended >> 8;
};

const blendSlot = (block: Uint8Array, slot: number, goal: Goal): void => {
  blendWord(block, slot, goal, [COLUMN.xLow, COLUMN.xHigh]);
  blendWord(block, slot, goal, [COLUMN.yLow, COLUMN.yHigh]);
};

export { blendSlot };

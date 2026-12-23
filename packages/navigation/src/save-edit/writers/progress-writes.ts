/* @layer bridge-wasm @kind logic */
import { PROGRESS_OFFSETS } from '@rotp/game-core';
import { BED_STATE_BUFFER, BYTE_MASK, FLAG_BUFFERS, STAGE_BUFFERS } from './writers.constants';
import type { FactWriter, PlannedWrite } from './write-plan.type';

const stageWrites = (offset: number, byte: number, value: number, done: boolean): PlannedWrite[] => {
  if (done) return byte >= value ? [] : [{ offset, after: value }];
  return byte >= value ? [{ offset, after: Math.max(0, value - 1) }] : [];
};

/**
 * The progress byte of a check. A flag bit is set or cleared; a stage is raised to the
 * check's step or lowered to the one before it. An item byte and a counter are refused:
 * the value they should hold is not the check's to choose.
 */
const progressWrites: FactWriter = ({ bufferIndex, mask, compare, value }, block, done) => {
  if (bufferIndex === undefined) return null;
  const offset = bufferIndex === BED_STATE_BUFFER ? null : PROGRESS_OFFSETS[bufferIndex] ?? null;
  if (offset === null) return 'not-saved';
  const byte = block[offset] ?? 0;
  if (mask !== undefined) {
    if (!FLAG_BUFFERS.includes(bufferIndex)) return 'item-byte';
    return [{ offset, after: (done ? byte | mask : byte & ~mask) & BYTE_MASK }];
  }
  if (compare !== 'gte' || typeof value !== 'number') return 'no-detection';
  if (!STAGE_BUFFERS.includes(bufferIndex)) return 'counter';
  return stageWrites(offset, byte, value, done);
};

export { progressWrites };

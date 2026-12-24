/* @layer bridge-wasm @kind logic */
import { PROGRESS_OFFSETS } from '@rotp/game-core';
import { BED_STATE_BUFFER, BYTE_MASK, FLAG_BUFFERS, STAGE_BUFFERS } from './writers.constants';
import type { FactWriter, PlannedWrite, WriteRefusal } from './write-plan.type';

const savedOffsetOf = (bufferIndex: number): number | null => (
  bufferIndex === BED_STATE_BUFFER ? null : PROGRESS_OFFSETS[bufferIndex] ?? null
);

const flagWrites = (offset: number, byte: number, mask: number, done: boolean): PlannedWrite[] => (
  [{ offset, after: (done ? byte | mask : byte & ~mask) & BYTE_MASK }]
);

const stageWrites = (offset: number, byte: number, value: number, done: boolean): PlannedWrite[] => {
  if (done) return byte >= value ? [] : [{ offset, after: value }];
  return byte >= value ? [{ offset, after: Math.max(0, value - 1) }] : [];
};

const refusalOf = (bufferIndex: number, hasMask: boolean, isStage: boolean): WriteRefusal | null => {
  if (hasMask) return FLAG_BUFFERS.includes(bufferIndex) ? null : 'item-byte';
  if (!isStage) return 'no-detection';
  return STAGE_BUFFERS.includes(bufferIndex) ? null : 'counter';
};

const progressWrites: FactWriter = ({ bufferIndex, mask, compare, value }, block, done) => {
  if (bufferIndex === undefined) return null;
  const offset = savedOffsetOf(bufferIndex);
  if (offset === null) return 'not-saved';
  const stage = compare === 'gte' && typeof value === 'number' ? value : null;
  const refusal = refusalOf(bufferIndex, mask !== undefined, stage !== null);
  if (refusal !== null) return refusal;
  const byte = block[offset] ?? 0;
  return mask === undefined ? stageWrites(offset, byte, stage ?? 0, done) : flagWrites(offset, byte, mask, done);
};

export { progressWrites };

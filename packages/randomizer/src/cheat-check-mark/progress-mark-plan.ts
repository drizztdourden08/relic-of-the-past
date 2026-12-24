/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { voidCall, numArgs } from '@rotp/game-core';
import type { MarkPlan } from './cheat-check-mark.type';
import { BUFFER_INDEX_OF_FLAG_TYPE, NO_ITEM_SENTINEL, SUBSTITUTION_BUFFER_INDEXES } from './cheat-check-mark.constants';
import { refusedMark } from './refused-mark';

const markSubstitutionTaken = (vanillaItemId: number): void =>
  voidCall('WasmCheatMarkSubstitutionTaken', numArgs(vanillaItemId));

const markNpcFlag = (flagType: number, flagMask: number, spriteType: number, postGfx: number): void =>
  voidCall('WasmTriggerNpcCheck', numArgs(flagType, flagMask, NO_ITEM_SENTINEL, spriteType, postGfx));

const progressMarkPlan = (check: CheckRecord, bufferIndex: number): MarkPlan => {
  const { itemId, flagType, flagMask, spriteType, postGfx } = check.gameId;
  if (SUBSTITUTION_BUFFER_INDEXES.has(bufferIndex)) {
    if (itemId === undefined) return refusedMark('no-key');
    return { write: () => markSubstitutionTaken(itemId) };
  }
  if (flagType === undefined || flagMask === undefined || flagMask === 0) {
    return refusedMark('no-mask');
  }
  if (BUFFER_INDEX_OF_FLAG_TYPE[flagType] !== bufferIndex) {
    return refusedMark('mismatch');
  }
  return { write: () => markNpcFlag(flagType, flagMask, spriteType ?? 0, postGfx ?? 0) };
};

export { progressMarkPlan };

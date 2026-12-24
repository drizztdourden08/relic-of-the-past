/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { voidCall, numArgs } from '@rotp/game-core';
import { detectionOf } from '../client/check-detection';
import type { MarkPlan } from './cheat-check-mark.type';
import { NO_ITEM_SENTINEL } from './cheat-check-mark.constants';
import { progressMarkPlan } from './progress-mark-plan';
import { roomSlotOf } from './room-slot-of';

const markChestCollected = (roomId: number, chestIndex: number): void =>
  voidCall('WasmCheatTriggerCheck', numArgs(roomId, chestIndex, NO_ITEM_SENTINEL));

const markOverworldEvent = (owScreen: number, mask: number): void =>
  voidCall('WasmTriggerOverworldCheck', numArgs(owScreen, mask, NO_ITEM_SENTINEL));

const markPlanOf = (check: CheckRecord): MarkPlan => {
  const detection = detectionOf(check.id);
  if (detection === null) return { refusal: 'the record carries no detection to write back' };
  const slot = roomSlotOf(check.gameId, detection);
  if (slot !== null) return { write: () => markChestCollected(slot.roomId, slot.chestIndex) };
  if (detection.mode === 'room-mask') return { refusal: 'its room flag is not a chest slot the console can open' };
  if (detection.mode === 'ow-mask') {
    const { owScreen, mask } = detection;
    return { write: () => markOverworldEvent(owScreen, mask) };
  }
  if (detection.mask === undefined) {
    return { refusal: 'its completion is a counter, which the console will not fake' };
  }
  return progressMarkPlan(check, detection.bufferIndex);
};

export { markPlanOf };

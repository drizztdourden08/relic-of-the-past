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
  if (detection === null) return { refusal: 'no-detection' };
  const slot = roomSlotOf(check.gameId, detection);
  if (slot !== null) return { write: () => markChestCollected(slot.roomId, slot.chestIndex) };
  if (detection.mode === 'room-mask') return { refusal: 'room-flag' };
  if (detection.mode === 'ow-mask') {
    const { owScreen, mask } = detection;
    return { write: () => markOverworldEvent(owScreen, mask) };
  }
  if (detection.mask === undefined) return { refusal: 'counter' };
  return progressMarkPlan(check, detection.bufferIndex);
};

export { markPlanOf };

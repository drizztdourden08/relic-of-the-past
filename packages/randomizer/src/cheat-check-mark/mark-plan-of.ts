/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { voidCall, numArgs } from '@rotp/game-core';
import { detectionOf } from '../client/check-detection';
import type { MarkPlan } from './cheat-check-mark.type';
import { NO_ITEM_SENTINEL } from './cheat-check-mark.constants';
import { progressMarkPlan } from './progress-mark-plan';
import { refusedMark } from './refused-mark';

const markChestCollected = (roomId: number, chestIndex: number): void =>
  voidCall('WasmCheatTriggerCheck', numArgs(roomId, chestIndex, NO_ITEM_SENTINEL));

const markOverworldEvent = (owScreen: number, mask: number): void =>
  voidCall('WasmTriggerOverworldCheck', numArgs(owScreen, mask, NO_ITEM_SENTINEL));

const markPlanOf = (check: CheckRecord): MarkPlan => {
  const detection = detectionOf(check.id);
  if (detection === null) return refusedMark('no-detection');
  if (detection.mode === 'room-mask') {
    const { roomId, chestIndex } = check.gameId;
    if (roomId === undefined || chestIndex === undefined) {
      return refusedMark('not-a-chest');
    }
    return { write: () => markChestCollected(roomId, chestIndex) };
  }
  if (detection.mode === 'ow-mask') {
    const { owScreen, mask } = detection;
    return { write: () => markOverworldEvent(owScreen, mask) };
  }
  if (detection.mask === undefined) {
    return refusedMark('counter');
  }
  return progressMarkPlan(check, detection.bufferIndex);
};

export { markPlanOf };

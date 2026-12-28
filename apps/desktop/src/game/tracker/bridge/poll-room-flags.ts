/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { getModule, wasStateJustLoaded } from '@rotp/game-core';
import { log } from '../../../log-bus';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { keepPossessionProven, readCompletedChecks, setsEqual, pollEventStatus, takeRetakenChecks, trackerState } from '@rotp/navigation';
import { isSeedArmed } from '@rotp/randomizer';
import { notifyListeners } from './notify-listeners';
import { FRESH_LOAD_MS } from './poll-room-flags.constants';
import { trackedPlacement } from './tracked-placement';

const ignoreRoomFlagReadFailure = (): void => undefined;

const isSameFile = (): boolean => useGameUIStore.getState().mode !== 'title' && !wasStateJustLoaded(FRESH_LOAD_MS);

const heldChecks = (now: Set<CheckId>, force: boolean): Set<CheckId> =>
  (force || isSeedArmed() || !isSameFile() ? now : keepPossessionProven(trackerState.currentCompletedChecks, now));

const pollRoomFlags = (force = false): void => {
  const mod = getModule();
  if (!mod) return;

  try {
    const read = readCompletedChecks(mod, trackerState.currentInventory, trackedPlacement());
    if (!read) return;
    const newCompleted = heldChecks(read, force);
    pollEventStatus(mod);
    const retaken = takeRetakenChecks();
    if (retaken.length > 0) notifyListeners(trackerState.checksRetakenListeners, retaken);

    if (force || !setsEqual(trackerState.currentCompletedChecks, newCompleted)) {
      log.app(`[Tracker] Completed checks: ${newCompleted.size} (was ${trackerState.currentCompletedChecks.size})`);
      trackerState.currentCompletedChecks = newCompleted;
      notifyListeners(trackerState.completedChecksListeners, newCompleted);
    }
  } catch {
    ignoreRoomFlagReadFailure();
  }
};

export { pollRoomFlags };

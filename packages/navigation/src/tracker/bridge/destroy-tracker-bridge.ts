/* @layer bridge-wasm @kind logic */
import { trackerState } from './tracker-state';

const destroyTrackerBridge = (): void => {
  if (trackerState.pollIntervalId !== null) {
    clearInterval(trackerState.pollIntervalId);
    trackerState.pollIntervalId = null;
  }
  Object.assign(window, { __onItemReceived: null });
  trackerState.currentInventory = new Set();
  trackerState.heartsHeld = 0;
  trackerState.bottlesHeld = 0;
  trackerState.gifts = [];
  trackerState.currentCompletedChecks = new Set();
};

export { destroyTrackerBridge };

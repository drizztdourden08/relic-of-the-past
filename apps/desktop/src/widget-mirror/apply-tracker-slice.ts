/* @layer renderer-app @kind logic */
import { trackerState } from '@rotp/navigation';
import { notifyListeners } from '@app/game/tracker/bridge/notify-listeners';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';
import { useLeftOpenStore } from '@app/stores/left-open-store';
import { mirroredReports } from './mirrored-reports';
import type { TrackerSlice } from './widget-mirror.type';

const applyTrackerSlice = ({ items, completed, eventsOn, eventsOff, reported, leftOpen, bottleMarks, hearts, bottles, gifts }: TrackerSlice): void => {
  mirroredReports.keys = new Set(reported);
  useLeftOpenStore.getState().setCheckIds(leftOpen);
  useBottleMarksStore.getState().setMarks(bottleMarks);
  trackerState.currentInventory = new Set(items);
  Object.assign(trackerState, { heartsHeld: hearts, bottlesHeld: bottles, gifts });
  trackerState.currentCompletedChecks = new Set(completed);
  trackerState.currentEventStatus = new Map([
    ...eventsOn.map((id) => [id, true] as const),
    ...eventsOff.map((id) => [id, false] as const),
  ]);
  notifyListeners(trackerState.inventoryListeners, trackerState.currentInventory);
  notifyListeners(trackerState.completedChecksListeners, trackerState.currentCompletedChecks);
  notifyListeners(trackerState.eventStatusListeners, trackerState.currentEventStatus);
};

export { applyTrackerSlice };

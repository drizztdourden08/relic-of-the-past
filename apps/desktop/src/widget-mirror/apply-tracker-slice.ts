/* @layer renderer-app @kind logic */
import { trackerState } from '@rotp/navigation';
import { notifyListeners } from '@app/game/tracker/bridge/notify-listeners';
import { mirroredReports } from './mirrored-reports';
import type { TrackerSlice } from './widget-mirror.type';

const applyTrackerSlice = ({ items, completed, eventsOn, eventsOff, reported }: TrackerSlice): void => {
  mirroredReports.keys = new Set(reported);
  trackerState.currentInventory = new Set(items);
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

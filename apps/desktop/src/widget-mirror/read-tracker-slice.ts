/* @layer renderer-app @kind logic */
import { getCompletedChecks, getCurrentInventory, getEventStatus, getHeldHearts } from '@app/game/tracker';
import { firedLocations, getSessionState } from '@app/game/randomizer-client';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';
import { useLeftOpenStore } from '@app/stores/left-open-store';
import type { TrackerSlice } from './widget-mirror.type';

const readTrackerSlice = (): TrackerSlice => {
  const events = [...getEventStatus()];
  const reported = getSessionState().session?.reported?.() ?? [];
  return {
    items: [...getCurrentInventory()],
    completed: [...getCompletedChecks()],
    eventsOn: events.filter(([, on]) => on).map(([id]) => id),
    eventsOff: events.filter(([, on]) => !on).map(([id]) => id),
    reported: [...new Set([...reported, ...firedLocations()])],
    leftOpen: [...useLeftOpenStore.getState().checkIds],
    bottleMarks: useBottleMarksStore.getState().marks,
    hearts: getHeldHearts(),
  };
};

export { readTrackerSlice };

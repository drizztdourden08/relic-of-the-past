/* @layer renderer-app @kind logic */
import { liveHoldings } from '@rotp/navigation';
import { getCompletedChecks, getEventStatus } from '@app/game/tracker';
import { firedLocations, getSessionState } from '@app/game/randomizer-client';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';
import { useLeftOpenStore } from '@app/stores/left-open-store';
import type { TrackerSlice } from './widget-mirror.type';

const readTrackerSlice = (): TrackerSlice => {
  const { inventory, hearts, bottles, gifts } = liveHoldings();
  const events = [...getEventStatus()];
  const reported = getSessionState().session?.reported?.() ?? [];
  return {
    items: [...inventory],
    completed: [...getCompletedChecks()],
    eventsOn: events.filter(([, on]) => on).map(([id]) => id),
    eventsOff: events.filter(([, on]) => !on).map(([id]) => id),
    reported: [...new Set([...reported, ...firedLocations()])],
    leftOpen: [...useLeftOpenStore.getState().checkIds],
    bottleMarks: useBottleMarksStore.getState().marks,
    hearts, bottles, gifts,
  };
};

export { readTrackerSlice };

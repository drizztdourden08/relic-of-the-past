/* @layer renderer-app @kind logic */
import { getCompletedChecks, getCurrentInventory, getEventStatus } from '@app/game/tracker';
import { firedLocations, getSessionState } from '@app/game/randomizer-client';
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
  };
};

export { readTrackerSlice };

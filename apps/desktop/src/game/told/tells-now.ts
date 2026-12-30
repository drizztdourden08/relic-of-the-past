/* @layer renderer-lib @kind logic */
import { TELLS_EVERYTHING, leastTelling } from '@rotp/randomizer';
import type { TrackerTells } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { activeRace } from '../race/active-race';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import { tellsAllowed } from './tells-allowed';

const tellsNow = (): TrackerTells => {
  const { placement } = getSessionState();
  if (placement === null) return TELLS_EVERYTHING;
  const { isFinished, own } = useToldStore.getState();
  const allowed = tellsAllowed({ seed: placement.trackerTells, isFinished, isRace: activeRace() !== undefined });
  return leastTelling([allowed, own]);
};

export { tellsNow };

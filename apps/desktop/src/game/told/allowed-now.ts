/* @layer renderer-lib @kind logic */
import { TELLS_EVERYTHING } from '@rotp/randomizer';
import type { TrackerTells } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { activeRace } from '../race/active-race';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import { tellsAllowed } from './tells-allowed';

const allowedNow = (): TrackerTells => {
  const { placement } = getSessionState();
  if (placement === null) return TELLS_EVERYTHING;
  return tellsAllowed({ seed: placement.trackerTells, isFinished: useToldStore.getState().isFinished, isRace: activeRace() !== undefined });
};

export { allowedNow };

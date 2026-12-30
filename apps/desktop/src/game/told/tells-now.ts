/* @layer renderer-lib @kind logic */
import { TELLS_EVERYTHING, leastTelling } from '@rotp/randomizer';
import type { TrackerTells } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import { allowedNow } from './allowed-now';

const tellsNow = (): TrackerTells =>
  (getSessionState().placement === null ? TELLS_EVERYTHING : leastTelling([allowedNow(), useToldStore.getState().own]));

export { tellsNow };

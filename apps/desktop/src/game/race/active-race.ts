/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { RaceSetup } from '@rotp/run-record';

const activeRace = (): RaceSetup | undefined => useProfilesStore.getState().active?.race;

export { activeRace };

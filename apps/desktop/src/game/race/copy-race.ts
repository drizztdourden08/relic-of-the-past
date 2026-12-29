/* @layer renderer-lib @kind logic */
import { nav } from '@drizztdourden08/brock-react';
import type { RaceSetup } from '@rotp/run-record';
import { useRaceCopyStore } from '@app/stores/race-copy-store';
import { PROFILES_ROUTE } from '@app/views/DataManager/library-routes.constants';

const copyRace = (race: RaceSetup): void => {
  useRaceCopyStore.setState({ race });
  nav.open(PROFILES_ROUTE);
};

export { copyRace };

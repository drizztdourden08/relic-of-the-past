/* @layer renderer-app @kind logic */
import { LOCK_CAUSE_ORDER } from '@drizztdourden08/brock-react';
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import { isRaceLockedSetting } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { activeRace } from '@app/game/race/active-race';

const raceLockProvider: LockCauseProvider<GameSettings> = {
  id: 'race',
  order: LOCK_CAUSE_ORDER.app,
  causeOf: (key) => {
    const race = activeRace();
    return race !== undefined && isRaceLockedSetting(key, race) ? 'race' : null;
  },
};

export { raceLockProvider };

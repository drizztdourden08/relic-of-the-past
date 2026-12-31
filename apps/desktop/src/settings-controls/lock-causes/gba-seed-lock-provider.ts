/* @layer renderer-app @kind logic */
import { LOCK_CAUSE_ORDER, useProfilesStore } from '@drizztdourden08/brock-react';
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import { gbaEntryOfKey } from '@rotp/features';
import type { GameSettings } from '@rotp/features';

const gbaSeedLockProvider: LockCauseProvider<GameSettings> = {
  id: 'gbaSeed',
  order: LOCK_CAUSE_ORDER.developer,
  causeOf: (key) => (gbaEntryOfKey(key)?.seeds === 'seed' && useProfilesStore.getState().active?.randomizer !== undefined ? 'gbaSeed' : null),
};

export { gbaSeedLockProvider };

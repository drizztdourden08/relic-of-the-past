/* @layer renderer-app @kind logic */
import { LOCK_CAUSE_ORDER, useProfilesStore } from '@drizztdourden08/brock-react';
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import { gbaEntryOfKey } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { seedHoldsPalace } from '@app/game/seed-palace';

const isSetBySeed = (key: string): boolean => {
  const randomizer = useProfilesStore.getState().active?.randomizer;
  return key === 'extraDungeon' ? seedHoldsPalace(randomizer) : gbaEntryOfKey(key)?.seeds === 'seed' && randomizer !== undefined;
};

const gbaSeedLockProvider: LockCauseProvider<GameSettings> = {
  id: 'gbaSeed',
  order: LOCK_CAUSE_ORDER.developer,
  causeOf: (key) => (isSetBySeed(key) ? 'gbaSeed' : null),
};

export { gbaSeedLockProvider };

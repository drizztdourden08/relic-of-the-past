/* @layer renderer-app @kind logic */
import { LOCK_CAUSE_ORDER } from '@drizztdourden08/brock-react';
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import { trickLocksOf } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { activeTricks } from '@app/randomizer/options/active-tricks';

const trickLockProvider: LockCauseProvider<GameSettings> = {
  id: 'tricks',
  order: LOCK_CAUSE_ORDER.app,
  causeOf: (key) => (trickLocksOf(activeTricks()).off.includes(key) ? 'randomizer' : null),
};

export { trickLockProvider };

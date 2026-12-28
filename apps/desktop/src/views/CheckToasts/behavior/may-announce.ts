/* @layer renderer-components @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { getModule } from '@rotp/game-core';
import { isLinkNearCheck, isPossessionProven } from '@rotp/navigation';
import { isSeedArmed } from '@rotp/randomizer';

const mayAnnounce = (check: CheckRecord): boolean => {
  if (check.statusOnly) return false;
  if (isSeedArmed() || !isPossessionProven(check)) return true;
  const core = getModule();
  return core === null || isLinkNearCheck(core, check);
};

export { mayAnnounce };

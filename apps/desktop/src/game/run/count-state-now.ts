/* @layer bridge-wasm @kind logic */
import { getProfileId } from '@rotp/game-core';
import type { StateCountKind } from '@rotp/run-record';
import { log } from '../../log-bus';
import { countStateUse } from '../../storage/profile-data-store';

const countStateNow = (kind: StateCountKind): void => {
  const profileId = getProfileId();
  if (profileId === null) return;
  countStateUse(profileId, kind, Date.now()).catch((error: unknown) => {
    log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
  });
};

export { countStateNow };

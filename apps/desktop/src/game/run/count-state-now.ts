/* @layer bridge-wasm @kind logic */
import { getProfileId } from '@rotp/game-core';
import type { StateCountKind } from '@rotp/run-record';
import { log } from '../../log-bus';
import { runData } from '../../storage/run-data';

const countStateNow = (kind: StateCountKind): void => {
  const profileId = getProfileId();
  if (profileId === null) return;
  runData.countState(profileId, kind, Date.now()).catch((error: unknown) => {
    log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
  });
};

export { countStateNow };

/* @layer bridge-wasm @kind logic */
import { log } from '../../../log-bus';
import { armOverrideFiredEvents } from '@rotp/game-core';
import { fireRegistryState } from '@rotp/randomizer';
import type { FireReportingSession } from '@rotp/randomizer';

const armFireReporting = (session: FireReportingSession): void => {
  const { locationByFireId, fired, firedLocationKeys, firedListeners, pickupListeners } = fireRegistryState;
  armOverrideFiredEvents((fireId) => {
    const location = locationByFireId.get(fireId);
    if (location === undefined) return;
    for (const listener of pickupListeners) listener(location);
    if (fired.has(fireId)) return;
    fired.add(fireId);
    firedLocationKeys.add(location);
    log.randomizer(`[Override] Substitution fired: ${location}`);
    session.reportCheck(location);
    for (const listener of firedListeners) listener(location);
  });
};

export { armFireReporting };

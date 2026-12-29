/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { countedLocations, liveSaveCounters, markLocationFired } from '@rotp/randomizer';
import { getSessionState } from '../session-store/get-session-state';
import { syncLeftOpen } from './sync-left-open';

const syncCountedLocations = (): void => {
  const core = getModule();
  const { placement } = getSessionState();
  if (!core || placement === null) return;
  const counted = countedLocations(liveSaveCounters(core), placement);
  for (const location of counted) markLocationFired(location);
  syncLeftOpen(new Set(counted));
};

export { syncCountedLocations };

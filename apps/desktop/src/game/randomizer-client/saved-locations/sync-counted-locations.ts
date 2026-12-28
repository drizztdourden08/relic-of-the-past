/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { countedLocations, liveSaveCounters, markLocationFired } from '@rotp/randomizer';
import { getSessionState } from '../session-store/get-session-state';

const syncCountedLocations = (): void => {
  const core = getModule();
  const { placement } = getSessionState();
  if (!core || placement === null) return;
  for (const location of countedLocations(liveSaveCounters(core), placement)) markLocationFired(location);
};

export { syncCountedLocations };

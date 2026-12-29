/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import type { TellerStay } from '@rotp/randomizer';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { tellerMemory } from './teller-memory';
import { SHORT_STAY_MS } from './tellers.constants';

const showWay = (check: CheckId, stays: TellerStay): void => {
  const { sell } = usePathGuideStore.getState();
  sell(check);
  if (stays === 'taken') {
    tellerMemory.setWay(check);
    return;
  }
  setTimeout(() => {
    const { sold, drop } = usePathGuideStore.getState();
    if (sold === check) drop();
  }, SHORT_STAY_MS);
};

export { showWay };

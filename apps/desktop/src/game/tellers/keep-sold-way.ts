/* @layer bridge-wasm @kind logic */
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { getCompletedChecks, onCompletedChecksChanged } from '../tracker';
import { tellerMemory } from './teller-memory';

const keepSoldWay = (): (() => void) => {
  const look = (): void => {
    const way = tellerMemory.way();
    if (way === undefined) return;
    const { sold, sell } = usePathGuideStore.getState();
    if (getCompletedChecks().has(way)) tellerMemory.setWay(null);
    else if (sold === null) sell(way);
  };
  look();
  return onCompletedChecksChanged(look);
};

export { keepSoldWay };

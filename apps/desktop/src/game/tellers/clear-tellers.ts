/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { setSeedTableActive } from '../item-power';
import { NO_AREA } from './tellers.constants';
import { tellersState } from './tellers-state';

const clearTellers = (): void => {
  const { round } = tellersState;
  if (!round) return;
  round.stop();
  round.finder.stop();
  tellersState.round = null;
  tellersState.visit = null;
  Object.assign(window, { __onTellerVisit: null });
  setSeedTableActive('tellers', false);
  getModule()?.ccall('WasmSetTellers', null, ['number', 'number', 'number', 'number', 'number'], [NO_AREA, NO_AREA, NO_AREA, NO_AREA, 0]);
  const { sold, drop } = usePathGuideStore.getState();
  if (sold !== null) drop();
};

export { clearTellers };

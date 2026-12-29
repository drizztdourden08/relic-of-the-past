/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { setSeedTableActive } from '../item-power';

const armOpenStart = (openStart = false): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmSetOpenStart', null, ['number'], [openStart ? 1 : 0]);
  setSeedTableActive('open-start', openStart);
};

export { armOpenStart };

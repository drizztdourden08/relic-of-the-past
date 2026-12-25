/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { setTelepathicHintsActive } from '../item-power';

const clearTelepathicHints = (): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearTelepathicHints', null, [], []);
  setTelepathicHintsActive(false);
};

export { clearTelepathicHints };

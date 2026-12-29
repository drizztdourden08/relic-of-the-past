/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';

const clearMinigames = (mod: EmscriptenModule): void => {
  for (const name of ['WasmClearMinigameLists', 'WasmClearMinigamePrices', 'WasmClearArchery']) mod.ccall(name, null, [], []);
};

export { clearMinigames };

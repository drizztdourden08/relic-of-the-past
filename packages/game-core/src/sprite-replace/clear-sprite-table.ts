/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';

const clearSpriteTable = (mod: EmscriptenModule): void => {
  mod.ccall('WasmClearSpriteReplaceTable', null, [], []);
};

export { clearSpriteTable };

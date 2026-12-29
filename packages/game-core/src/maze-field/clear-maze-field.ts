/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';

const clearMazeField = (mod: EmscriptenModule): void => {
  mod.ccall('WasmClearMazeField', null, [], []);
};

export { clearMazeField };

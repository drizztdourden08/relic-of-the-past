/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';

const clearRoomPatches = (mod: EmscriptenModule): void => {
  mod.ccall('WasmClearRoomPatches', null, [], []);
};

export { clearRoomPatches };

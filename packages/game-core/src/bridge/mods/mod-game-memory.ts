/* @layer packages @kind logic */
import type { EmscriptenModule } from '../../types';
import { GAME_MEMORY_BYTES } from './mod-game-memory.constants';

const modGameMemory = (mod: EmscriptenModule): (() => Uint8Array) => {
  let at = 0;
  let heap: Uint8Array | null = null;
  let view: Uint8Array = new Uint8Array(GAME_MEMORY_BYTES);
  return () => {
    if (heap === mod.HEAPU8) return view;
    at ||= mod.ccall('WasmGetModRam', 'number', [], []);
    if (at === 0) return view;
    heap = mod.HEAPU8;
    view = heap.subarray(at, at + GAME_MEMORY_BYTES);
    return view;
  };
};

export { modGameMemory };

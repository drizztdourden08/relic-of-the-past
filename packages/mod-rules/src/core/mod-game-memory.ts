/* @layer packages @kind logic */
import type { RulesCore } from './rules-core.type';
import { GAME_MEMORY_BYTES } from '../box/exchange.constants';

const modGameMemory = (mod: RulesCore): (() => Uint8Array) => {
  let at = 0;
  let heap: Uint8Array | null = null;
  let view: Uint8Array = new Uint8Array(GAME_MEMORY_BYTES);
  return () => {
    if (heap === mod.HEAPU8) return view;
    at ||= Number(mod.ccall('WasmGetModRam', 'number', [], []));
    if (at === 0) return view;
    heap = mod.HEAPU8;
    view = heap.subarray(at, at + GAME_MEMORY_BYTES);
    return view;
  };
};

export { modGameMemory };

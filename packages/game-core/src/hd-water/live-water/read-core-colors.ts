/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import { isLayerHidden } from '../../hd-weather/core-weather';
import { CORE_WORD_COUNT, CORE_WORDS, FULL_BRIGHTNESS, HALF_VEIL, PALETTE_WORDS } from './live-water.constants';
import type { CoreColors } from './live-water.type';

const readCoreColors = (): CoreColors | null => callPtr<CoreColors>('WasmLightSceneEntries', (mod, pointer) => {
  const heap = mod.HEAPU8;
  const words = new Int32Array(heap.buffer, heap.byteOffset + pointer, CORE_WORD_COUNT);
  const at = (name: keyof typeof CORE_WORDS): number => words[CORE_WORDS[name]] ?? 0;
  return {
    entries: heap.subarray(at('data'), at('data') + at('size')),
    palette: new Uint16Array(heap.buffer, heap.byteOffset + at('colors'), PALETTE_WORDS),
    brightness: at('brightness') / FULL_BRIGHTNESS,
    veilShare: at('isVeilHalf') && !isLayerHidden() ? HALF_VEIL : 1,
    veilShift: [at('shiftX'), at('shiftY')],
  };
});

export { readCoreColors };

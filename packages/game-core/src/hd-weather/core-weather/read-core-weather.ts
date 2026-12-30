/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import {
  COVERING_OVERLAYS, FULL_BRIGHTNESS, FULL_COLORS, HEADER, HEADER_WORDS, PEDESTAL_OTHER_ITEM, PEDESTAL_STEP, QUIET_BEDS, STORY_OVERLAYS,
} from './core-weather.constants';
import type { CoreWeather } from './core-weather.type';
import { kindsOf } from './kinds-of';
import { placeOf } from './place-of';

const readCoreWeather = (): CoreWeather | null => callPtr<CoreWeather>('WasmHdWeatherFrame', (mod, pointer) => {
  const heap = mod.HEAPU8;
  const header = new Int32Array(heap.buffer, heap.byteOffset + pointer, HEADER_WORDS);
  const at = (name: keyof typeof HEADER): number => header[HEADER[name]] ?? 0;
  const pedestal = at('pedestal'), step = pedestal & PEDESTAL_STEP;
  return {
    hidden: kindsOf(at('hidden')),
    isCovered: COVERING_OVERLAYS.has(at('overlay')),
    area: at('area'),
    stage: at('stage'),
    clock: at('clock'),
    brightness: at('brightness') / FULL_BRIGHTNESS,
    link: [at('linkX'), at('linkY')],
    hasLamp: at('hasLamp') !== 0,
    pedestal: { step, hasSword: step > 0 && (pedestal & PEDESTAL_OTHER_ITEM) === 0 },
    colors: at('colors') / FULL_COLORS,
    around: at('around'),
    place: placeOf(at('place'), at('area')),
    hasStoryWeather: STORY_OVERLAYS.has(at('overlay')),
    hasOwnBed: !QUIET_BEDS.has(at('ambient')),
  };
});

export { readCoreWeather };

/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import { FULL_BRIGHTNESS, HEADER, HEADER_WORDS, MIST_OVERLAYS, OVERLAY_BYTE, RAIN_OVERLAY } from './core-frame.constants';
import type { CoreLightFrame } from './core-frame.type';
import { circleOf } from './circle-of';
import { isBlackPicture } from './is-black-picture';
import { landsOf } from './lands-of';
import { readCasts } from './read-casts';
import { readCoreRoom } from './read-core-room';
import { readNextTiles } from './read-next-tiles';
import { readTiles } from './read-tiles';

const readCoreLight = (): CoreLightFrame | null => callPtr<CoreLightFrame>('WasmLightSceneFrame', (mod, pointer) => {
  const heap = mod.HEAPU8;
  const header = new Int32Array(heap.buffer, heap.byteOffset + pointer, HEADER_WORDS).slice();
  const at = (name: keyof typeof HEADER): number => header[HEADER[name]] ?? 0;
  const width = at('width'), height = at('height');
  return {
    mask: { data: heap.subarray(at('mask'), at('mask') + width * height * 2), width, height },
    casts: readCasts(heap, at('cast'), at('castCount')),
    tiles: () => readTiles(header),
    nextTiles: (area) => readNextTiles(header, area),
    stage: at('stage'),
    isRaining: at('overlay') === RAIN_OVERLAY,
    hasRainLayer: (at('overlay') & OVERLAY_BYTE) === RAIN_OVERLAY,
    isMisty: MIST_OVERLAYS.has(at('overlay')),
    hasPendant: at('pendants') !== 0,
    isFresh: at('isFresh') !== 0,
    isBlack: isBlackPicture(heap, at),
    isDark: at('brightness') === 0,
    brightness: Math.min(1, at('brightness') / FULL_BRIGHTNESS),
    mainModule: at('mainModule'),
    submodule: at('submodule'),
    area: at('area'),
    lands: landsOf(at),
    room: readCoreRoom(heap, at),
    facing: at('facing'),
    hasLinkLight: at('linkLight') !== 0,
    circle: circleOf(header),
  };
});

export { readCoreLight };

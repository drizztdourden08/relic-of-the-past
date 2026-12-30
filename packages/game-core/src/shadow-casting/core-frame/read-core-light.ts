/* @layer bridge-wasm @kind logic */
import { callPtr, callWhenRunning } from '../../bridge/wasm-call';
import { AREA_STRIDE, ATTRIBUTE_BYTES, CGRAM_WORDS, GROUND_TILE_WORDS, HEADER, HEADER_WORDS, MIST_OVERLAYS, RAIN_OVERLAY, SCREEN_TILES, VRAM_WORDS } from './core-frame.constants';
import type { CoreLightFrame } from './core-frame.type';
import type { AreaTiles } from '../area-tiles';
import { isBlackPicture } from './is-black-picture';
import { landsOf } from './lands-of';
import { readCasts } from './read-casts';
import { readCoreRoom } from './read-core-room';

const readTiles = (header: Int32Array): AreaTiles | null => callWhenRunning<AreaTiles | null>(null, (mod) => {
  const pointer = mod.ccall('WasmLightSceneTiles', 'number', [], []);
  if (!pointer) return null;
  const heap = mod.HEAPU8;
  const words = (at: number, count: number): Uint16Array => new Uint16Array(heap.buffer, heap.byteOffset + at, count);
  const side = header[HEADER.isBig] ? SCREEN_TILES * 2 : SCREEN_TILES;
  const attributes = header[HEADER.attributes] ?? 0;
  return {
    cols: side, rows: side, stride: AREA_STRIDE,
    words: words(pointer, AREA_STRIDE * AREA_STRIDE),
    vram: words(header[HEADER.vram] ?? 0, VRAM_WORDS),
    cgram: words(header[HEADER.cgram] ?? 0, CGRAM_WORDS),
    attributes: heap.subarray(attributes, attributes + ATTRIBUTE_BYTES),
    tileBase: header[HEADER.groundTiles] ?? 0,
    get withoutShadows() {
      const without = mod.ccall('WasmLightTilesWithoutShadows', 'number', [], []);
      return without ? words(without, GROUND_TILE_WORDS) : null;
    },
  };
});

const readCoreLight = (): CoreLightFrame | null => callPtr<CoreLightFrame>('WasmLightSceneFrame', (mod, pointer) => {
  const heap = mod.HEAPU8;
  const header = new Int32Array(heap.buffer, heap.byteOffset + pointer, HEADER_WORDS).slice();
  const at = (name: keyof typeof HEADER): number => header[HEADER[name]] ?? 0;
  const width = at('width'), height = at('height');
  return {
    mask: { data: heap.subarray(at('mask'), at('mask') + width * height * 2), width, height },
    casts: readCasts(heap, at('cast'), at('castCount')),
    tiles: () => readTiles(header),
    stage: at('stage'),
    isRaining: at('overlay') === RAIN_OVERLAY,
    isMisty: MIST_OVERLAYS.has(at('overlay')),
    hasPendant: at('pendants') !== 0,
    isFresh: at('isFresh') !== 0,
    isBlack: isBlackPicture(heap, at),
    mainModule: at('mainModule'),
    submodule: at('submodule'),
    area: at('area'),
    lands: landsOf(at),
    room: readCoreRoom(heap, at),
    facing: at('facing'),
    hasLinkLight: at('linkLight') !== 0,
  };
});

export { readCoreLight };

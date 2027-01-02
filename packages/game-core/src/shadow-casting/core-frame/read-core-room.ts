/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { ATTRIBUTE_BYTES, CGRAM_WORDS, DARKEST, ROOM_FLOORS, ROOM_LIGHT, SCREEN_TILES, VRAM_WORDS } from './core-frame.constants';
import type { CoreRoom, HeaderReader } from './core-frame.type';
import { frontWalls } from './front-walls';
import { wallSlide } from './wall-slide';
import { withoutLampCircle } from './without-lamp-circle';

const readCoreRoom = (heap: Uint8Array, at: HeaderReader): CoreRoom | null => {
  const index = at('room'), light = at('roomLight'), isDark = (light & ROOM_LIGHT.isDark) !== 0;
  if (index < 0) return null;
  const plain = at('plain'), width = at('width'), height = at('height');
  const words = (pointer: number, count: number): Uint16Array => new Uint16Array(heap.buffer, heap.byteOffset + pointer, count);
  const colors = words(at('cgram'), CGRAM_WORDS);
  const plainTiles = (): AreaTiles => ({
    cols: SCREEN_TILES, rows: SCREEN_TILES, stride: SCREEN_TILES,
    words: words(at('roomTiles'), SCREEN_TILES * SCREEN_TILES * ROOM_FLOORS),
    vram: words(at('vram'), VRAM_WORDS), cgram: colors,
    attributes: heap.subarray(at('roomAttributes'), at('roomAttributes') + ATTRIBUTE_BYTES),
    tileBase: at('groundTiles'), withoutShadows: null, corrected: null,
  });
  return {
    doorTypes: words(at('doorTypes'), 16), doorAddresses: words(at('doorAddresses'), 16), doorDirections: words(at('doorDirections'), 16),
    index, colors, darkness: at('darkness') / DARKEST,
    original: plain === 0 ? null : { data: heap.subarray(plain, plain + width * height * 4), width, height },
    isDark, hasCone: (light & ROOM_LIGHT.hasCone) !== 0, hasTorches: (light & ROOM_LIGHT.hasTorches) !== 0,
    kinds: () => heap.subarray(at('roomKinds'), at('roomKinds') + SCREEN_TILES * SCREEN_TILES * ROOM_FLOORS),
    slide: () => (isDark ? null : wallSlide(plainTiles(), at('frontShift'))),
    tiles: () => {
      const tiles = plainTiles();
      return { ...tiles, words: isDark ? withoutLampCircle(tiles.words) : frontWalls(tiles, at('frontShift')) };
    },
  };
};

export { readCoreRoom };

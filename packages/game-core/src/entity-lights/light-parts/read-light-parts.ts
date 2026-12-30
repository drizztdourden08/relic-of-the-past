/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import { FLIP_X, FLIP_Y, MEMORY_BYTES, PART_BYTES, PARTS_HEADER, PARTS_HEADER_WORDS, VRAM_WORDS } from './light-parts.constants';
import type { LightPart, LightParts } from './light-parts.type';

const partAt = (view: DataView, at: number): LightPart => {
  const flip = view.getUint8(at + 11);
  return {
    x: view.getInt16(at, true),
    y: view.getInt16(at + 2, true),
    tile: view.getUint16(at + 4, true),
    cell: view.getUint16(at + 6, true),
    cast: view.getUint8(at + 8),
    size: view.getUint8(at + 9),
    row: view.getUint8(at + 10),
    isMirroredX: (flip & FLIP_X) !== 0,
    isMirroredY: (flip & FLIP_Y) !== 0,
  };
};

const readLightParts = (pictureRows: number): LightParts | null => callPtr<LightParts>('WasmLightParts', (mod, pointer) => {
  const heap = mod.HEAPU8;
  const header = new Int32Array(heap.buffer, heap.byteOffset + pointer, PARTS_HEADER_WORDS);
  const at = (name: keyof typeof PARTS_HEADER): number => header[PARTS_HEADER[name]] ?? 0;
  const view = new DataView(heap.buffer, heap.byteOffset + at('parts'), at('count') * PART_BYTES);
  return {
    parts: Array.from({ length: at('count') }, (_, part) => partAt(view, part * PART_BYTES)),
    memory: heap.subarray(at('memory'), at('memory') + MEMORY_BYTES),
    vram: new Uint16Array(heap.buffer, heap.byteOffset + at('vram'), VRAM_WORDS),
    picture: heap.subarray(at('picture'), at('picture') + at('pitch') * pictureRows),
    pitch: at('pitch'),
    left: at('left'),
    top: at('top'),
    hasCalmFlashes: at('calmFlashes') !== 0,
  };
});

export { readLightParts };

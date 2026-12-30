/* @layer bridge-wasm @kind logic */
import { callPtr } from '../bridge/wasm-call';
import { PARTS_HEADER, PARTS_HEADER_WORDS } from '../entity-lights/light-parts/light-parts.constants';
import { SPINNING, SWORD_MEMORY } from './sword-glow.constants';
import type { BladeWish } from './sword-glow.type';

const readSword = (): BladeWish | null => callPtr<BladeWish>('WasmLightParts', ({ HEAPU8: heap }, pointer) => {
  const header = new Int32Array(heap.buffer, heap.byteOffset + pointer, PARTS_HEADER_WORDS), memory = header[PARTS_HEADER.memory] ?? 0;
  const at = (name: keyof typeof SWORD_MEMORY): number => heap[memory + SWORD_MEMORY[name]] ?? 0;
  return { level: at('level'), isSpinning: at('playerState') === SPINNING, isCalm: header[PARTS_HEADER.calmFlashes] !== 0 };
});

export { readSword };

/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { decodeMapMemory } from './decode-map-memory';
import { MAP_MEMORY_BYTES } from './map-memory.constants';
import type { MapMemory } from './map-memory.type';

const wasmGetMapMemory = (): MapMemory | null =>
  callPtr('WasmMapMemory', (mod, ptr) => decodeMapMemory(mod.HEAPU8.slice(ptr, ptr + MAP_MEMORY_BYTES)));

export { wasmGetMapMemory };

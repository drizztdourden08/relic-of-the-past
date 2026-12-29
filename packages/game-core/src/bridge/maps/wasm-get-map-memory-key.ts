/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { MAP_MEMORY_BYTES } from './map-memory.constants';

const HASH_START = 0x811c9dc5;

const HASH_STEP = 0x01000193;

const wasmGetMapMemoryKey = (): number | null =>
  callPtr('WasmMapMemory', (mod, ptr) => mod.HEAPU8.subarray(ptr, ptr + MAP_MEMORY_BYTES)
    .reduce((hash, byte) => Math.imul(hash ^ byte, HASH_STEP) >>> 0, HASH_START));

export { wasmGetMapMemoryKey };

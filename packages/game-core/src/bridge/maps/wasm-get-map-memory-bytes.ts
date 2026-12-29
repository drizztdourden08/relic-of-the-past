/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { MAP_MEMORY_BYTES } from './map-memory.constants';

const wasmGetMapMemoryBytes = (): Uint8Array | null =>
  callPtr('WasmMapMemory', (mod, ptr) => mod.HEAPU8.slice(ptr, ptr + MAP_MEMORY_BYTES));

export { wasmGetMapMemoryBytes };

/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { READ_BYTES } from './shared-progress.constants';

const wasmReadSharedProgress = (): Uint8Array | null =>
  callPtr('WasmReadSharedProgress', (mod, ptr) => mod.HEAPU8.slice(ptr, ptr + READ_BYTES));

export { wasmReadSharedProgress };

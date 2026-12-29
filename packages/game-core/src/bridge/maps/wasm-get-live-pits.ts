/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { decodeLivePits } from './decode-live-pits';
import { LIVE_PIT_BYTES } from './map-memory.constants';
import type { LivePits } from './map-memory.type';

const wasmGetLivePits = (): LivePits | null =>
  callPtr('WasmMapLivePits', (mod, ptr) => decodeLivePits(mod.HEAPU8.slice(ptr, ptr + LIVE_PIT_BYTES)));

export { wasmGetLivePits };

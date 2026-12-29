/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { decodeWorldMapFacts } from './decode-world-map-facts';
import { WORLD_FACT_BYTES } from './world-map-facts.constants';
import type { WorldMapFacts } from './world-map-facts.type';

const wasmGetWorldMapFacts = (): WorldMapFacts | null =>
  callPtr('WasmWorldMapFacts', (mod, ptr) => decodeWorldMapFacts(mod.HEAPU8.slice(ptr, ptr + WORLD_FACT_BYTES)));

export { wasmGetWorldMapFacts };

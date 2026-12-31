/* @layer bridge-wasm @kind logic */
import { callPtr, numberCall } from '../wasm-call';
import { decodeWorldMapFacts } from './decode-world-map-facts';
import { withNinthLanding } from './with-ninth-landing';
import { WORLD_FACT_BYTES } from './world-map-facts.constants';
import type { WorldMapFacts } from './world-map-facts.type';

const wasmGetWorldMapFacts = (): WorldMapFacts | null => {
  const facts = callPtr('WasmWorldMapFacts', (mod, ptr) => decodeWorldMapFacts(mod.HEAPU8.slice(ptr, ptr + WORLD_FACT_BYTES)));
  return facts && numberCall('WasmNinthLandingOffered', 0) !== 0 ? withNinthLanding(facts) : facts;
};

export { wasmGetWorldMapFacts };

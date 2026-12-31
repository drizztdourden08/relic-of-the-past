/* @layer bridge-wasm @kind logic */
import { callPtr } from '../bridge/wasm-call';
import { ALL_SHOWN, WHOLE } from './quarters-shown.constants';
import type { QuarterShares } from './quarters-shown.type';
import { shareForLayers } from './share-for-layers';

const quartersShown = (): QuarterShares => callPtr<QuarterShares>('WasmFluidUncovered', (mod, pointer) => {
  const [upperLeft = WHOLE, upperRight = WHOLE, lowerLeft = WHOLE, lowerRight = WHOLE] = new Int32Array(mod.HEAPU8.buffer, mod.HEAPU8.byteOffset + pointer, ALL_SHOWN.length);
  return [shareForLayers(upperLeft / WHOLE), shareForLayers(upperRight / WHOLE), shareForLayers(lowerLeft / WHOLE), shareForLayers(lowerRight / WHOLE)];
}) ?? ALL_SHOWN;

export { quartersShown };

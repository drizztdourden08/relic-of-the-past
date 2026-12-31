/* @layer bridge-wasm @kind logic */
import { callPtr } from '../bridge/wasm-call';
import { shareForLayers } from './share-for-layers';

const WHOLE = 256;
const ALL_SHOWN = [1, 1, 1, 1] as const;

type QuarterShares = readonly [upperLeft: number, upperRight: number, lowerLeft: number, lowerRight: number];

const quartersShown = (): QuarterShares => callPtr<QuarterShares>('WasmFluidUncovered', (mod, pointer) => {
  const [upperLeft = WHOLE, upperRight = WHOLE, lowerLeft = WHOLE, lowerRight = WHOLE] = new Int32Array(mod.HEAPU8.buffer, mod.HEAPU8.byteOffset + pointer, ALL_SHOWN.length);
  return [shareForLayers(upperLeft / WHOLE), shareForLayers(upperRight / WHOLE), shareForLayers(lowerLeft / WHOLE), shareForLayers(lowerRight / WHOLE)];
}) ?? ALL_SHOWN;

export { quartersShown };

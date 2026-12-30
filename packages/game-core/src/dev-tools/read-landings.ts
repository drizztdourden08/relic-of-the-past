/* @layer bridge-wasm @kind logic */
import { landingsOfMask } from '../bridge/world-map/landings-of-mask';
import type { BirdLandings } from '../bridge/world-map';
import type { DevCore } from './dev-tools.type';

const readLandings = (core: DevCore): BirdLandings | null => {
  const mask = Number(core.ccall('WasmFlightOffered', 'number', [], []));
  return mask < 0 ? null : landingsOfMask(mask);
};

export { readLandings };

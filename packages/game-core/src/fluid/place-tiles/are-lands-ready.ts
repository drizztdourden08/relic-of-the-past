/* @layer bridge-wasm @kind logic */
import { layersReady } from './layers-ready';
import { placeSources } from './place-sources';

const areLandsReady = (): boolean => {
  const seen = placeSources.around(0);
  return [...layersReady.values()].every((isReady) => seen.every(isReady));
};

export { areLandsReady };

/* @layer bridge-wasm @kind logic */
import { trackerState } from './tracker-state';
import type { ChecksRetakenListener } from './bridge.type';

const onChecksRetaken = (fn: ChecksRetakenListener): () => void => {
  trackerState.checksRetakenListeners.add(fn);
  return () => trackerState.checksRetakenListeners.delete(fn);
};

export { onChecksRetaken };

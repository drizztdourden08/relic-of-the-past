/* @layer bridge-wasm @kind logic */
import { captureState } from './capture-state';

const clearPending = (): void => {
  if (captureState.pendingTimer) clearTimeout(captureState.pendingTimer);
  Object.assign(captureState, { pending: null, pendingTimer: null, base: null });
};

export { clearPending };

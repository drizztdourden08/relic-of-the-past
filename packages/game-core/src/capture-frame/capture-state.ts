/* @layer bridge-wasm @kind logic */
import type { CaptureState } from './capture-frame.type';

const captureState: CaptureState = { pending: null, pendingTimer: null, base: null, layers: null };

export { captureState };

/* @layer bridge-wasm @kind logic */
import { CAPTURE_TIMEOUT_MS } from './capture-frame.constants';
import { captureState } from './capture-state';
import { clearPending } from './clear-pending';
import { encodePicture } from './encode-picture';
import { finishAtFrameEnd } from './finish-at-frame-end';

const captureGameFrameBlob = (): Promise<Blob | null> => new Promise((resolve) => {
  captureState.pending?.(null);
  clearPending();
  captureState.pending = resolve;
  captureState.pendingTimer = setTimeout(() => {
    const { base } = captureState;
    clearPending();
    if (base) void encodePicture(base.canvas).then(resolve);
    else resolve(null);
  }, CAPTURE_TIMEOUT_MS);
  finishAtFrameEnd();
});

export { captureGameFrameBlob };

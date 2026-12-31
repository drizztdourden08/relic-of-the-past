/* @layer bridge-wasm @kind logic */
import { atFrameEnd } from './at-frame-end';
import { captureState } from './capture-state';
import { finishCapture } from './finish-capture';
import { frameNow } from './frame-now';

const finishAtFrameEnd = (): void => atFrameEnd(() => {
  if (!captureState.pending) return;
  if (captureState.base?.frame === frameNow()) finishCapture();
  else finishAtFrameEnd();
});

export { finishAtFrameEnd };

/* @layer bridge-wasm @kind logic */
import { captureState } from './capture-state';
import { keepPicture } from './keep-picture';

const fulfillFrameCapture = (canvas: HTMLCanvasElement | null): void => {
  if (captureState.pending && canvas?.width && canvas.height) captureState.base = keepPicture(canvas);
};

export { fulfillFrameCapture };

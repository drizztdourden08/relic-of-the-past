/* @layer bridge-wasm @kind logic */
import { captureState } from './capture-state';
import { clearPending } from './clear-pending';
import { drawShown } from './draw-shown';
import { encodePicture } from './encode-picture';

const finishCapture = (): void => {
  const { pending, base, layers } = captureState;
  if (!pending) return;
  clearPending();
  if (!base) {
    pending(null);
    return;
  }
  const { canvas, pen } = base;
  for (const layer of layers?.() ?? []) drawShown(pen, layer);
  void encodePicture(canvas).then(pending);
};

export { finishCapture };

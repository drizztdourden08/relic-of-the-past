/* @layer bridge-wasm @kind logic */
import { captureState } from './capture-state';
import { clearPending } from './clear-pending';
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
  for (const layer of layers?.() ?? []) pen.drawImage(layer, 0, 0, canvas.width, canvas.height);
  void encodePicture(canvas).then(pending);
};

export { finishCapture };

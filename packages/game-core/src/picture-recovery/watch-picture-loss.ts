/* @layer bridge-wasm @kind logic */
import { CONTEXT_LOST_EVENT } from './picture-recovery.constants';

const watchPictureLoss = (canvases: readonly HTMLCanvasElement[], onLost: () => void): (() => void) => {
  for (const canvas of canvases) canvas.addEventListener(CONTEXT_LOST_EVENT, onLost);
  return () => {
    for (const canvas of canvases) canvas.removeEventListener(CONTEXT_LOST_EVENT, onLost);
  };
};

export { watchPictureLoss };

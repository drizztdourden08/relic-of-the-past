/* @layer renderer-components @kind logic */
import type { DisplaySize } from '../GameLayer.type';

// The layer assigns the same CSS pixel size to every canvas in its stack.
const canvasSizes = new WeakMap<HTMLCanvasElement, DisplaySize>();

const litSize = (canvas: HTMLCanvasElement, longestSide: number): { width: number; height: number } => {
  const assigned = canvasSizes.get(canvas);
  const clientWidth = assigned ? Math.round(assigned.width) : canvas.clientWidth;
  const clientHeight = assigned ? Math.round(assigned.height) : canvas.clientHeight;
  const wanted = window.devicePixelRatio;
  const scale = Math.min(wanted, longestSide / Math.max(1, clientWidth, clientHeight));
  return { width: Math.max(1, Math.round(clientWidth * scale)), height: Math.max(1, Math.round(clientHeight * scale)) };
};

export { canvasSizes, litSize };

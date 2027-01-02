/* @layer renderer-components @kind logic */
import { canvasSizes } from './canvas-sizes';

const litSize = (canvas: HTMLCanvasElement, longestSide: number): { width: number; height: number } => {
  const assigned = canvasSizes.get(canvas);
  const clientWidth = assigned ? Math.round(assigned.width) : canvas.clientWidth;
  const clientHeight = assigned ? Math.round(assigned.height) : canvas.clientHeight;
  const wanted = window.devicePixelRatio;
  const scale = Math.min(wanted, longestSide / Math.max(1, clientWidth, clientHeight));
  return { width: Math.max(1, Math.round(clientWidth * scale)), height: Math.max(1, Math.round(clientHeight * scale)) };
};

export { litSize };

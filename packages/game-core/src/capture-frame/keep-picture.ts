/* @layer bridge-wasm @kind logic */
import type { KeptPicture } from './capture-frame.type';
import { drawShown } from './draw-shown';
import { frameNow } from './frame-now';

const keepPicture = (source: HTMLCanvasElement): KeptPicture | null => {
  const canvas = document.createElement('canvas');
  canvas.width = source.width;
  canvas.height = source.height;
  const pen = canvas.getContext('2d');
  if (!pen) return null;
  pen.imageSmoothingQuality = 'low';
  drawShown(pen, source);
  return { canvas, pen, frame: frameNow() };
};

export { keepPicture };

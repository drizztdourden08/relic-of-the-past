/* @layer bridge-wasm @kind logic */
import type { DrawnBox } from '../../hd-water/live-water/live-water.type';

const keepInside = (pen: CanvasRenderingContext2D, [left, top, right, bottom]: DrawnBox, zoom: number): void => {
  pen.beginPath();
  pen.rect(left * zoom, top * zoom, (right - left) * zoom, (bottom - top) * zoom);
  pen.clip();
};

export { keepInside };

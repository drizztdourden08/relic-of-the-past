/* @layer bridge-wasm @kind logic */
import { flightZoom } from '../fluid';

const drawShown = (pen: CanvasRenderingContext2D, source: HTMLCanvasElement): void => {
  const { width, height } = pen.canvas, zoom = flightZoom() ?? 1, across = source.width / zoom, down = source.height / zoom;
  pen.drawImage(source, (source.width - across) / 2, (source.height - down) / 2, across, down, 0, 0, width, height);
};

export { drawShown };

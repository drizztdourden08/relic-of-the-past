/* @layer renderer-components @kind logic */
import type { DrawnPiece } from '@rotp/play-modes';

const drawPiece = (canvas: HTMLCanvasElement, piece: DrawnPiece | null): void => {
  canvas.hidden = piece === null;
  if (piece === null) return;
  const { width, height, pixels } = piece;
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d')?.putImageData(new ImageData(pixels, width, height), 0, 0);
};

export { drawPiece };

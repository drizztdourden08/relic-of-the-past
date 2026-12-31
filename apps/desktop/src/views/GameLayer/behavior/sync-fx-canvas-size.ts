/* @layer renderer-components @kind logic */
import { flightZoom } from '@rotp/game-core';
import type { BufferSize } from '../GameLayer.type';

const syncFxCanvasSize = (gameCanvas: HTMLCanvasElement, fxCanvas: HTMLCanvasElement, setBufSize: (s: BufferSize) => void): void => {
  if (gameCanvas.width === fxCanvas.width && gameCanvas.height === fxCanvas.height) return;
  fxCanvas.width = gameCanvas.width;
  fxCanvas.height = gameCanvas.height;
  if (flightZoom() === null) setBufSize({ w: gameCanvas.width, h: gameCanvas.height });
};

export { syncFxCanvasSize };

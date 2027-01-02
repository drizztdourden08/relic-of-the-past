/* @layer renderer-other @kind logic */
import { wasmGetHandheldWindow } from '@rotp/game-core';
import { WINDOWED_ROWS } from './hooks.constants';

const canvasNativeHeight = (fallback: number, rowsPerLine = 2, canvasId = 'canvas'): number => {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  const rows = canvas && canvas.height > 0 ? canvas.height / rowsPerLine : fallback;
  return wasmGetHandheldWindow() === null ? rows : Math.min(rows, WINDOWED_ROWS);
};

export { canvasNativeHeight };

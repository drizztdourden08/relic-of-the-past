/* @layer renderer-components @kind types */
import type React from 'react';
import type { WaterRenderer } from '@rotp/game-core';

interface WaterFeedParams {
  status: string;
  canvasKey: number;
}

interface WaterLoopParams extends WaterFeedParams {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  waterCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface WaterDraw {
  renderer: WaterRenderer;
  canvas: HTMLCanvasElement;
  picture: HTMLCanvasElement | null;
  isLit: boolean;
  step: number;
}

export type { WaterDraw, WaterFeedParams, WaterLoopParams };

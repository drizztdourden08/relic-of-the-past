/* @layer renderer-components @kind types */
import type React from 'react';

interface PictureRecoveryParams {
  status: string;
  canvasKey: number;
  effectsKey: string;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  groundCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  holesCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  seasonCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  snowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  waterCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  weatherCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  coverCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export type { PictureRecoveryParams };

/* @layer renderer-components @kind types */
import type React from 'react';
import type { WantedEffects } from './effects-wanted.type';

type CanvasRef = React.RefObject<HTMLCanvasElement | null>;

interface PictureEffectsParams extends WantedEffects {
  status: string;
  canvasKey: number;
  canvasRef: CanvasRef;
  fxCanvasRef: CanvasRef;
  shadowCanvasRef: CanvasRef;
  groundCanvasRef: CanvasRef;
  holesCanvasRef: CanvasRef;
  seasonCanvasRef: CanvasRef;
  snowCanvasRef: CanvasRef;
  snowfallCanvasRef: CanvasRef;
  waterCanvasRef: CanvasRef;
  weatherCanvasRef: CanvasRef;
  coverCanvasRef: CanvasRef;
}

export type { PictureEffectsParams };

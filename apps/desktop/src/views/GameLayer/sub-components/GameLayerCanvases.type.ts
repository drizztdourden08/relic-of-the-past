/* @layer renderer-components @kind types */
import type React from 'react';

interface GameLayerCanvasesProps {
  canvasKey: number;
  running: boolean;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  groundCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  holesCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  seasonCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  snowCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  snowfallCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  waterCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  weatherCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  coverCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
}

type EffectCanvases = Required<Pick<GameLayerCanvasesProps, 'shadowCanvasRef' | 'groundCanvasRef' | 'holesCanvasRef' | 'seasonCanvasRef' | 'snowCanvasRef' | 'snowfallCanvasRef' | 'waterCanvasRef' | 'weatherCanvasRef' | 'coverCanvasRef'>>;

export type { EffectCanvases, GameLayerCanvasesProps };

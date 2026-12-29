/* @layer renderer-components @kind types */
import type React from 'react';
import type { LiveScene, ShadowRenderer } from '@rotp/game-core';

interface ShadowLoopParams {
  status: string;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCastingRef: React.RefObject<boolean>;
}

interface LitPicture {
  renderer: ShadowRenderer;
  live: LiveScene;
  dispose: () => void;
}

interface LitPace {
  slowFrames: number;
  frames: number;
  lastTime: number;
  step: number;
}

export type { LitPace, LitPicture, ShadowLoopParams };

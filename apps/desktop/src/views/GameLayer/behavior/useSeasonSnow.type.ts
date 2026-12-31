/* @layer renderer-components @kind types */
import type React from 'react';
import type { LiveSnow, SnowFall, SnowRenderer } from '@rotp/game-core';
import type { PictureNow } from './useHdGround.type';

type CanvasRef = React.RefObject<HTMLCanvasElement | null>;

interface SeasonSnowParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: CanvasRef;
  shadowCanvasRef: CanvasRef;
  snowCanvasRef: CanvasRef;
  snowfallCanvasRef: CanvasRef;
  pictureNow: PictureNow;
}

interface SnowPicture {
  renderer: SnowRenderer;
  live: LiveSnow;
  fall: SnowFall;
  dispose: () => void;
}

interface SnowFrame extends Omit<SnowPicture, 'dispose'> {
  picture: HTMLCanvasElement;
  fallCanvas: HTMLCanvasElement;
  isLit: boolean;
  time: number;
}

export type { SeasonSnowParams, SnowFrame, SnowPicture };

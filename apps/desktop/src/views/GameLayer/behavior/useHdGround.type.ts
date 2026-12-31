/* @layer renderer-components @kind types */
import type React from 'react';
import type { GroundRenderer, LiveGround } from '@rotp/game-core';

type PictureNow = (time: number) => HTMLCanvasElement | null;

interface GroundParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  groundCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface GroundPicture {
  renderer: GroundRenderer;
  live: LiveGround;
  dispose: () => void;
}

interface GroundFrame extends Omit<GroundPicture, 'dispose'> {
  picture: HTMLCanvasElement;
}

interface ShownPicture {
  time: number;
  canvas: HTMLCanvasElement | null;
}

export type { GroundFrame, GroundParams, GroundPicture, PictureNow, ShownPicture };

/* @layer renderer-components @kind types */
import type React from 'react';
import type { WaterRenderer } from '@rotp/game-core';

type RoomWaterRef = React.RefObject<(() => HTMLCanvasElement | null) | null>;

interface WaterFeedParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
}

interface WaterLoopParams extends WaterFeedParams {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  waterCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  roomWaterRef: RoomWaterRef;
}

interface WaterDraw {
  renderer: WaterRenderer;
  canvas: HTMLCanvasElement;
  picture: HTMLCanvasElement | null;
  isLit: boolean;
  step: number;
}

export type { RoomWaterRef, WaterDraw, WaterFeedParams, WaterLoopParams };

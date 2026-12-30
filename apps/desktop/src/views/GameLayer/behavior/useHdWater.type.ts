/* @layer renderer-components @kind types */
import type React from 'react';
import type { PlainPicture, WaterRenderer } from '@rotp/game-core';

type RoomWater = (plain?: PlainPicture) => HTMLCanvasElement | null;
type WaterRecord = 'off' | 'recordAllWading' | 'recordAllWithEntries';
type RoomWaterRef = React.RefObject<RoomWater | null>;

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
  plain?: PlainPicture;
  isLit: boolean;
  step: number;
}

export type { RoomWater, RoomWaterRef, WaterDraw, WaterFeedParams, WaterLoopParams, WaterRecord };

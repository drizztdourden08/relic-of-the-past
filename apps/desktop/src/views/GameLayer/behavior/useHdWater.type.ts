/* @layer renderer-components @kind types */
import type React from 'react';
import type { PlainPicture, WaterRenderer } from '@rotp/game-core';
import type { PictureNow } from './useHdGround.type';

type RoomWater = (plain?: PlainPicture | HTMLCanvasElement) => HTMLCanvasElement | null;
type WaterRecord = 'off' | 'recordAllWading' | 'recordAllWithEntries';
type RoomWaterRef = React.RefObject<RoomWater | null>;

interface WaterFeedParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
}

interface WaterLoopParams extends WaterFeedParams {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  pictureNow: PictureNow;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  waterCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  roomWaterRef: RoomWaterRef;
}

interface WaterDraw {
  renderer: WaterRenderer;
  canvas: HTMLCanvasElement;
  picture: HTMLCanvasElement | null;
  plain?: PlainPicture | HTMLCanvasElement;
  isLit: boolean;
  step: number;
}

export type { RoomWater, RoomWaterRef, WaterDraw, WaterFeedParams, WaterLoopParams, WaterRecord };

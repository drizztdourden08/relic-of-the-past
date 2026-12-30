/* @layer renderer-components @kind types */
import type React from 'react';
import type { LiveScene, ShadowCastingProject, ShadowQuality, ShadowRenderer } from '@rotp/game-core';
import type { RoomWaterRef } from './useHdWater.type';

interface ShadowLoopParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCastingRef: React.RefObject<boolean>;
  roomWaterRef: RoomWaterRef;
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
  calmRounds: number;
  patience: number;
  isTrying: boolean;
}

interface LitFrame {
  lit: LitPicture;
  project: ShadowCastingProject;
  picture: HTMLCanvasElement;
  roomWater: HTMLCanvasElement | null;
  step: number;
  time: number;
}

interface PictureStep {
  quality: ShadowQuality;
  longestSide: number;
}

export type { LitFrame, LitPace, LitPicture, PictureStep, ShadowLoopParams };

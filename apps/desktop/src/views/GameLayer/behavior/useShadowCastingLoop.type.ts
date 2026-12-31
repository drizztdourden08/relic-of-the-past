/* @layer renderer-components @kind types */
import type React from 'react';
import type { LitWhere, LiveScene, ShadowCastingProject, ShadowQuality, ShadowRenderer, SwordFrame } from '@rotp/game-core';
import type { PictureNow, PlainNow } from './useHdGround.type';
import type { RoomWater, RoomWaterRef } from './useHdWater.type';

interface ShadowLoopParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  pictureNow: PictureNow;
  plainNow: PlainNow;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  roomWaterRef: RoomWaterRef;
}

type LitRecord = 'off' | 'recordAll' | 'recordAllWithoutOvals' | 'recordAllWithPainted' | 'recordAllKeepingOvals';

interface SwordWatch {
  now: () => SwordFrame | null;
  rest: () => void;
}

interface FireWatch {
  after: (where: LitWhere) => void;
  rest: () => void;
}

interface LitPicture {
  renderer: ShadowRenderer;
  live: LiveScene;
  sword: SwordWatch;
  fire: FireWatch;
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
  isClean: boolean;
  roomWater: RoomWater | null;
  step: number;
  time: number;
}

interface PictureStep {
  quality: ShadowQuality;
  longestSide: number;
}

export type { FireWatch, LitFrame, LitPace, LitPicture, LitRecord, PictureStep, ShadowLoopParams, SwordWatch };

/* @layer renderer-components @kind types */
import type React from 'react';
import type { GroundRenderer, GroundScene, LiveGround, PlainPicture } from '@rotp/game-core';
import type { LitPace } from './useShadowCastingLoop.type';

type PictureNow = (time: number) => HTMLCanvasElement | null;
type PlainNow = (plain: PlainPicture) => HTMLCanvasElement | null;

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
  pace: LitPace;
  dispose: () => void;
}

interface GroundFrame extends Omit<GroundPicture, 'dispose' | 'pace'> {
  picture: HTMLCanvasElement;
  pace: LitPace;
  time: number;
}

interface ShownPicture {
  time: number;
  frame: number;
  canvas: HTMLCanvasElement | null;
}

interface ShownGround extends ShownPicture {
  scene: GroundScene | null;
}

interface HdGround {
  pictureNow: PictureNow;
  plainNow: PlainNow;
}

export type { GroundFrame, GroundParams, GroundPicture, HdGround, PictureNow, PlainNow, ShownGround, ShownPicture };

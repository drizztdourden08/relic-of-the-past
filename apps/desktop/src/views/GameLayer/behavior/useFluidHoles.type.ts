/* @layer renderer-components @kind types */
import type React from 'react';
import type { HoleRenderer, HoleScene, LiveHoles, PlainPicture } from '@rotp/game-core';
import type { HdGround, ShownPicture } from './useHdGround.type';

interface FluidHolesParams extends HdGround {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  holesCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface HolePicture {
  renderer: HoleRenderer;
  live: LiveHoles;
  dispose: () => void;
}

interface HoleFrame extends Omit<HolePicture, 'dispose'> {
  picture: HTMLCanvasElement | PlainPicture;
  time: number;
}

interface ShownHoleScene extends ShownPicture {
  scene: HoleScene | null;
}

export type { FluidHolesParams, HoleFrame, HolePicture, ShownHoleScene };

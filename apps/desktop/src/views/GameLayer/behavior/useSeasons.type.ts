/* @layer renderer-components @kind types */
import type React from 'react';
import type { LiveSeason, SeasonRenderer, SeasonSetting } from '@rotp/game-core';
import type { PictureNow } from './useHdGround.type';

interface SeasonsParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  seasonCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  pictureNow: PictureNow;
}

interface WantedSeason {
  setting: SeasonSetting;
  hasLeaves: boolean;
}

interface SeasonPicture {
  renderer: SeasonRenderer;
  live: LiveSeason;
  dispose: () => void;
}

interface SeasonFrame extends Omit<SeasonPicture, 'dispose'> {
  picture: HTMLCanvasElement;
  time: number;
}

export type { SeasonFrame, SeasonPicture, SeasonsParams, WantedSeason };

/* @layer renderer-app @kind types */
import type { DevCore, WorldMapSide } from '@rotp/game-core';
import type { Pad } from '../hand-play.type';

interface FlyRun {
  core: DevCore;
  pad: Pad;
  landing: number;
  world: WorldMapSide;
  frames: number;
}

type FlyStage = 'ground' | 'bird' | 'map-opens' | 'map' | 'lands';

type FlyStep = { error: string; partial?: boolean } | null;

export type { FlyRun, FlyStage, FlyStep };

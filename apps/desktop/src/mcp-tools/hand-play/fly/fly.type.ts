/* @layer renderer-app @kind types */
import type { DevCore } from '@rotp/game-core';
import type { Pad } from '../hand-play.type';

interface FlyRun {
  core: DevCore;
  pad: Pad;
  landing: number;
  frames: number;
}

type FlyStage = 'ground' | 'bird' | 'map-opens' | 'map' | 'lands';

type FlyStep = { error: string; partial?: boolean } | null;

export type { FlyRun, FlyStage, FlyStep };

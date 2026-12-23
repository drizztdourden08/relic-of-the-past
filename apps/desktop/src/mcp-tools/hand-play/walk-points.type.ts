/* @layer renderer-app @kind types */
import type { DevCore } from '@rotp/game-core';
import type { Pad } from './hand-play.type';

interface WalkRun {
  core: DevCore;
  pad: Pad;
  key: string;
  frames: number;
  stalls: number;
}

export type { WalkRun };

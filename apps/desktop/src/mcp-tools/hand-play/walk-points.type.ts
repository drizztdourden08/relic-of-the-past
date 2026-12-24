/* @layer renderer-app @kind types */
import type { DevCore, Point } from '@rotp/game-core';
import type { Pad, WalkStop } from './hand-play.type';

interface WalkOrder {
  core: DevCore;
  pad: Pad;
  points: readonly Point[];
  limit: number;
}

interface WalkRun {
  core: DevCore;
  pad: Pad;
  key: string;
  limit: number;
  frames: number;
  stalls: number;
  heartsLost: () => number;
}

interface WalkMove {
  mask: number;
  frames: number;
}

interface WalkEnd {
  stop: WalkStop | null;
  frames: number;
  end: Point;
  heartsLost: number;
}

export type { WalkEnd, WalkMove, WalkOrder, WalkRun };

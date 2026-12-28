/* @layer renderer-app @kind types */
import type { DevCore, LiveSprite, Point } from '@rotp/game-core';
import type { NearNode, NodeTest, WalkDirection } from '@rotp/navigation';
import type { LiveScreen, Pad, WalkAim, WalkStop } from '../hand-play.type';

type FloorName = 'upper' | 'lower';

type WalkLeg =
  | { kind: 'walk'; to: Point }
  | { kind: 'cross'; walk: WalkDirection; from: Point; to: Point };

type CrossLeg = Extract<WalkLeg, { kind: 'cross' }>;

interface WalkPlan {
  legs: WalkLeg[];
  near: NearNode;
  aim: WalkAim;
  limit: number;
}

interface WalkOrder {
  core: DevCore;
  pad: Pad;
  live: LiveScreen;
  point: Point;
  floor?: FloorName;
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

type LegStop = WalkStop | 'strayed';

interface LegEnd {
  stop: LegStop | null;
  leg: WalkLeg | null;
}

interface WalkWait {
  waited: boolean;
  stop: LegStop | null;
  held: number;
}

interface BarredCells {
  learn: (leg: WalkLeg) => LiveSprite | null;
  test: NodeTest;
}

export type { BarredCells, CrossLeg, FloorName, LegEnd, LegStop, WalkLeg, WalkMove, WalkOrder, WalkPlan, WalkRun, WalkWait };

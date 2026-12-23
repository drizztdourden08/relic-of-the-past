/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';
import type { StandAim, StandField } from '@rotp/navigation';
import type { WalkAim } from './hand-play.type';

interface WalkRoute {
  field: StandField;
  aim: StandAim;
}

interface WalkPlan {
  points: Point[];
  aim: WalkAim;
  limit: number;
}

export type { WalkPlan, WalkRoute };

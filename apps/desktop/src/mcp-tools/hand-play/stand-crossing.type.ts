/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';
import type { DevToolResult } from '../dev-tools/dev-tools.type';

interface StandVerdict extends DevToolResult {
  note?: string;
}

interface StandCrossing extends StandVerdict {
  transitionStarted: boolean;
  wentThrough: boolean;
  to: object;
  end: Point;
}

export type { StandCrossing, StandVerdict };

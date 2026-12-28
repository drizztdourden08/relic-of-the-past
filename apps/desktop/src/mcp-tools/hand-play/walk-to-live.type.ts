/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';
import type { FloorName } from './walk/walk.type';
import type { DevToolResult } from '../dev-tools/dev-tools.type';

interface WalkRequest {
  point: Point;
  floor?: FloorName;
  place: boolean;
}

type WalkReport = DevToolResult & {
  end?: Point;
  areaOrigin?: Point;
  target?: Point;
  arrived?: boolean;
  partial?: boolean;
};

export type { WalkReport, WalkRequest };

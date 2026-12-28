/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';
import type { DevToolResult } from '../dev-tools/dev-tools.type';

interface WalkRequest {
  point: Point;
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

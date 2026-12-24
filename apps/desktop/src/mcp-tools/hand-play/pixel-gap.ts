/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';

const pixelGap = (from: Point, to: Point): number => Math.round(Math.hypot(to.x - from.x, to.y - from.y));

export { pixelGap };

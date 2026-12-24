/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';

interface GroundDrop {
  slot: number;
  kind: string;
  world: Point;
  standAt: Point;
  height: number;
  timer: number;
  floor: 'upper' | 'lower';
}

export type { GroundDrop };

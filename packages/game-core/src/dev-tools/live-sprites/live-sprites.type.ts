/* @layer bridge-wasm @kind types */
import type { Point } from '../dev-tools.type';

interface LiveSprite {
  slot: number;
  type: number;
  subtype: number;
  state: number;
  world: Point;
  height: number;
  health: number;
  floor: 'upper' | 'lower';
  hostile: boolean;
  asleep: boolean;
  immune: boolean;
  boss: boolean;
  drop: string | null;
  timer: number;
}

interface PlacedSprite {
  type: number;
  world: Point;
  started: boolean;
}

export type { LiveSprite, PlacedSprite };

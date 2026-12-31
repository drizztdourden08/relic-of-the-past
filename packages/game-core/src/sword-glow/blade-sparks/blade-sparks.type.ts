/* @layer bridge-wasm @kind types */
import type { Blade, BladeWish, Point } from '../sword-glow.type';

interface ArcPoint {
  at: Point;
  along: Point;
  out: Point;
  share: number;
}

interface SparkFrame {
  blade: Blade | null;
  world: Point;
  time: number;
  wish: BladeWish;
}

export type { ArcPoint, SparkFrame };

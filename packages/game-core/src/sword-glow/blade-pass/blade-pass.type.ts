/* @layer bridge-wasm @kind types */
import type { BladeLook, BladeNow, Point, Spark } from '../sword-glow.type';

interface BladeDraw {
  now: BladeNow;
  picture: WebGLTexture;
  mask: WebGLTexture;
  view: { width: number; height: number };
  world: Point;
  time: number;
  strength: number;
  isCalm: boolean;
}

interface BladePass {
  draw: (draw: BladeDraw) => void;
  dispose: () => void;
}

interface SparkDraw {
  sparks: readonly Spark[];
  look: BladeLook;
  world: Point;
  time: number;
  power: number;
  view: { width: number; height: number };
}

export type { BladeDraw, BladePass, SparkDraw };

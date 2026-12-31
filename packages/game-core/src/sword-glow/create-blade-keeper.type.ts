/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../shadow-casting/core-frame';
import type { BladeWish, Point } from './sword-glow.type';

interface BladeFrame {
  core: CoreLightFrame;
  colors: { entries: Uint8Array; palette: Uint16Array } | null;
  world: Point;
  time: number;
  night: number;
  wish: BladeWish;
}

export type { BladeFrame };

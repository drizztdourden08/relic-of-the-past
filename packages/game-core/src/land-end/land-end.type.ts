/* @layer bridge-wasm @kind types */
import type { PassTarget } from '../shadow-casting/gl-passes';

interface LandEndFrame {
  picture: WebGLTexture;
  mask: WebGLTexture;
  size: { width: number; height: number };
  world: readonly [x: number, y: number];
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
  target: PassTarget;
}

interface LandEnd {
  draw: (frame: LandEndFrame) => void;
  dispose: () => void;
}

export type { LandEnd, LandEndFrame };

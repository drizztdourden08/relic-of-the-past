/* @layer bridge-wasm @kind types */
import type { PassTarget } from '../shadow-casting/gl-passes';

type ShoreBox = readonly [left: number, top: number, right: number, bottom: number];

interface LandPlace {
  home: readonly [x: number, y: number];
  width: number;
  height: number;
}

interface LandEndFrame {
  picture: WebGLTexture;
  mask: WebGLTexture;
  size: { width: number; height: number };
  world: readonly [x: number, y: number];
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
  shores?: readonly ShoreBox[];
  target: PassTarget;
}

interface LandEnd {
  draw: (frame: LandEndFrame) => void;
  dispose: () => void;
}

export type { LandEnd, LandEndFrame, LandPlace, ShoreBox };

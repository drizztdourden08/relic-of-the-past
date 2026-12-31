/* @layer bridge-wasm @kind types */
import type { FlameNow } from '../../shadow-casting/flame-sway';
import type { FireAir } from '../fire-air';
import type { PieceSet } from '../pieces';
import type { BurningFire } from '../real-fire.type';

interface FireDraw {
  fires: readonly BurningFire[];
  flame: FlameNow;
  picture: WebGLTexture;
  mask: WebGLTexture;
  casts: Float32Array;
  corner: readonly [left: number, top: number];
  view: { width: number; height: number };
  drawn: readonly [left: number, top: number, right: number, bottom: number];
  strength: number;
  isIris: boolean;
  air: FireAir;
  isModern: boolean;
  isSimple: boolean;
}

interface FireList {
  rows: Float32Array;
  pieces: Float32Array;
  made: number;
}

interface FireStep {
  air: FireAir;
  time: number;
  set: PieceSet;
}

interface PiecesTexture {
  texture: WebGLTexture;
  fill: (list: FireList, rowTexels: number) => void;
}

interface StylePass {
  draw: (draw: FireDraw) => void;
  dispose: () => void;
}

interface FirePass extends StylePass {
  prepare: (isModern: boolean) => void;
}

export type { FireDraw, FireList, FirePass, FireStep, PiecesTexture, StylePass };

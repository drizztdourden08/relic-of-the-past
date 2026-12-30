/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame';
import type { WindUniforms } from '../../wind-now';
import type { LeafBodies } from '../leaf-bodies';
import type { LeafLand } from '../leaf-land';

interface LeafPatch {
  home: readonly [x: number, y: number];
  land: LeafLand;
  bodies: LeafBodies;
}

interface LeafFrame {
  patches: readonly LeafPatch[];
  casts: readonly CoreCast[];
  mask: WebGLTexture;
  width: number;
  height: number;
  left: number;
  top: number;
  lying: number;
  sun: readonly [across: number, down: number, unused: number, strength: number];
  wind: WindUniforms;
  seconds: number;
  brightness: number;
}

interface LeafPass {
  draw: (frame: LeafFrame) => void;
  dispose: () => void;
}

interface LandTextures {
  foot: WebGLTexture;
  over: WebGLTexture;
}

export type { LandTextures, LeafFrame, LeafPass, LeafPatch };

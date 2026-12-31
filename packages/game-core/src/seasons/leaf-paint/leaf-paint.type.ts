/* @layer bridge-wasm @kind types */
import type { DrawnBox } from '../../hd-water/live-water/live-water.type';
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
  drawnBox: DrawnBox;
  width: number;
  height: number;
  scale: number;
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

type LeafUniform =
  | 'u_view' | 'u_frame' | 'u_scale' | 'u_home' | 'u_sun' | 'u_isShade' | 'u_lying' | 'u_seconds' | 'u_bright' | 'u_tones' | 'u_feet' | 'u_mask' | 'u_foot' | 'u_over'
  | 'u_windWay' | 'u_windMiddle' | 'u_windPhase' | 'u_windSize';

interface LeafProgram {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  vertices: WebGLVertexArrayObject;
  buffers: readonly [places: WebGLBuffer, looks: WebGLBuffer];
  at: (name: LeafUniform) => WebGLUniformLocation | null;
}

export type { LandTextures, LeafFrame, LeafPass, LeafPatch, LeafProgram, LeafUniform };

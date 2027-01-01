/* @layer bridge-wasm @kind types */
import type { GlPass, PassTarget } from '../../shadow-casting/gl-passes';
import type { PlainPicture } from '../../shadow-casting/renderer';
import type { PassRun } from '../../shadow-casting/gl-passes/gl-pass.type';
import type { WaterScene } from '../live-water';
import type { FieldPasses, FieldSteps, WaterField } from '../water-field';
import type { Ripples } from '../water-ripples';
import type { WaterGround, WaterPlace } from '../water-ground';

type WaterEffects = 'all' | 'mirrors' | 'plain';

interface ComingField {
  ground: WaterGround;
  made: FieldSteps;
  done: number;
}

interface JoinedFields {
  standing: WaterPlace | null;
  coming: ComingField | null;
}

interface WaterGl {
  gl: WebGL2RenderingContext;
  bakes: FieldPasses;
  surface: GlPass;
  relief: GlPass;
  entries: WebGLTexture;
  palette: WebGLTexture;
  stamps: WebGLTexture;
  kinds: WebGLTexture;
  ripples: Ripples | null;
  effects: WaterEffects;
  fields: Map<WaterGround, WaterField>;
  joined: JoinedFields;
}

interface WaterGlow {
  moon: readonly [x: number, share: number];
  lights: Float32Array;
}

interface SurfaceDraw {
  scene: WaterScene;
  pass: GlPass;
  target: PassTarget;
  picture: WebGLTexture;
  mask: WebGLTexture;
  isScreen: boolean;
  strength: number;
  glow?: WaterGlow;
}

interface SurfacePart {
  place: WaterPlace;
  field: WaterField;
  ripples: WebGLTexture | null;
  isFirst: boolean;
}

type SurfaceInputs = Pick<PassRun, 'textures' | 'floats' | 'vectors' | 'lists'>;

interface WaterRenderer {
  prepareExit: (ground: WaterGround) => void;
  setEffects: (effects: WaterEffects) => void;
  resize: (width: number, height: number) => void;
  render: (picture: HTMLCanvasElement | PlainPicture, scene: WaterScene) => void;
  dispose: () => void;
}

export type { ComingField, SurfaceDraw, SurfaceInputs, SurfacePart, WaterEffects, WaterGl, WaterGlow, WaterRenderer };

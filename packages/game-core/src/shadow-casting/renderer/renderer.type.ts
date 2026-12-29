/* @layer bridge-wasm @kind types */
import type { ShadowMood } from '../../shadow-casting-types';
import type { GlPass, Layer } from '../gl-passes';
import type { LightScene } from '../height-scene';

interface StandingCast {
  number: number;
  x: number;
  foot: number;
  ground: number;
  halfWidth: number;
  height: number;
  top: number;
}

interface FrameMask {
  data: Uint8Array;
  width: number;
  height: number;
}

interface LightFrame {
  picture: TexImageSource;
  pictureBox?: readonly [left: number, top: number, width: number, height: number];
  view: { left: number; top: number; width: number; height: number };
  mask: FrameMask | null;
  casts: readonly StandingCast[];
  mood: ShadowMood;
  time: number;
  strength: number;
}

type ShadowQuality = 'high' | 'low';

interface ShadowRenderer {
  setScene: (scene: LightScene | null) => void;
  setQuality: (quality: ShadowQuality) => void;
  resize: (width: number, height: number) => void;
  render: (frame: LightFrame) => void;
  clear: () => void;
  dispose: () => void;
}

interface Passes {
  sun: GlPass;
  soften: GlPass;
  shade: GlPass;
  lamps: GlPass;
  cast: GlPass;
  small: GlPass;
  blur: GlPass;
  picture: GlPass;
}

interface SceneTextures {
  surface: WebGLTexture;
  plan: WebGLTexture;
  marks: WebGLTexture;
}

interface Layers {
  raw: Layer | null;
  light: Layer | null;
  shade: Layer | null;
  lamps: Layer | null;
  casts: Layer | null;
  small: Layer | null;
  softAcross: Layer | null;
  soft: Layer | null;
  glowAcross: Layer | null;
  glow: Layer | null;
}

interface SunLight {
  flat: readonly [number, number, number];
  vector: readonly [number, number, number];
  softness: number;
}

interface Dust {
  program: WebGLProgram;
  seeds: WebGLBuffer;
  place: number;
  at: (name: string) => WebGLUniformLocation | null;
}

interface Renderer {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  dust: Dust;
  passes: Passes;
  scene: LightScene | null;
  textures: SceneTextures;
  picture: WebGLTexture;
  mask: WebGLTexture;
  layers: Layers;
  baked: { sun: string; lamps: boolean };
  quality: ShadowQuality;
}

export type { Dust, FrameMask, Layers, LightFrame, Passes, Renderer, SceneTextures, ShadowQuality, ShadowRenderer, StandingCast, SunLight };

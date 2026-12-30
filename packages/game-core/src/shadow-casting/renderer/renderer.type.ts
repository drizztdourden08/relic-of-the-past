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

interface LitPlace {
  left: number;
  top: number;
  home: readonly [x: number, y: number];
  casts: readonly StandingCast[];
}

interface RoomCone {
  x: number;
  y: number;
  way: readonly [x: number, y: number];
}

interface RoomLook {
  burns: boolean;
  cone: RoomCone | null;
}

interface LightFrame {
  picture: TexImageSource;
  drawnBox?: readonly [left: number, top: number, right: number, bottom: number];
  pictureBox?: readonly [left: number, top: number, width: number, height: number];
  view: { width: number; height: number };
  places: readonly LitPlace[];
  mask: FrameMask | null;
  mood: ShadowMood | null;
  room?: RoomLook;
  time: number;
  strength: number;
}

type ShadowQuality = 'high' | 'low';

interface ShadowRenderer {
  setScenes: (scenes: readonly LightScene[]) => void;
  setQuality: (quality: ShadowQuality) => void;
  resize: (width: number, height: number) => void;
  render: (frame: LightFrame) => void;
  clear: () => void;
  dispose: () => void;
}

type Passes = {
  sun: GlPass;
  soften: GlPass;
  shade: GlPass;
  lamps: GlPass;
  cast: GlPass;
  small: GlPass;
  blur: GlPass;
  picture: GlPass;
  room: GlPass;
};

type SceneTextures = {
  surface: WebGLTexture;
  plan: WebGLTexture;
  marks: WebGLTexture;
};

type BakedLayers = {
  raw: Layer | null;
  light: Layer | null;
  shade: Layer | null;
  lamps: Layer | null;
};

type FrameLayers = {
  casts: Layer | null;
  small: Layer | null;
  softAcross: Layer | null;
  soft: Layer | null;
  glowAcross: Layer | null;
  glow: Layer | null;
};

interface SceneSlot {
  scene: LightScene | null;
  textures: SceneTextures;
  layers: BakedLayers;
  baked: { sun: string; lamps: boolean };
}

interface ShownPlace {
  slot: SceneSlot;
  scene: LightScene;
  place: LitPlace;
}

interface CastLight {
  flat: readonly [number, number, number];
  share: number;
}

type LightOfCast = (cast: StandingCast, part: ShownPlace) => CastLight | null;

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
  slots: SceneSlot[];
  picture: WebGLTexture;
  mask: WebGLTexture;
  layers: FrameLayers;
  quality: ShadowQuality;
}

export type {
  CastLight, Dust, FrameLayers, FrameMask, LightFrame, LightOfCast, LitPlace, Passes, Renderer, RoomCone, RoomLook, SceneSlot, ShadowQuality, ShadowRenderer, ShownPlace, StandingCast, SunLight,
};

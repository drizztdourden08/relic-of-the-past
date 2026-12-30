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
  upright: number;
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
  hasFlames: boolean;
  cone: RoomCone | null;
}

interface FrameLight {
  id: string;
  x: number;
  y: number;
  height: number;
  reach: number;
  color: readonly [red: number, green: number, blue: number];
  way: readonly [x: number, y: number];
  lean: number;
  castsShadows: boolean;
  carrier: number;
}

type GlowEffect = 'soft' | 'gem' | 'fire' | 'frost' | 'spark';

interface SpriteGlow {
  id: string;
  carrier: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  strength: number;
  effect: GlowEffect;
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
  lights: readonly FrameLight[];
  glows: readonly SpriteGlow[];
  weather: FrameWeather;
  clock: FrameClock;
  time: number;
  strength: number;
}

interface FrameWeather {
  area: number;
  isRaining: boolean;
  isMisty: boolean;
  isUndimmed: boolean;
}

interface FrameClock {
  hour: number;
  night: number;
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
  live: GlPass;
  lit: GlPass | null;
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
  shades: Layer | null;
  moreShades: Layer | null;
  live: Layer | null;
  paint: Layer | null;
  relief: Layer | null;
  sky: Layer | null;
  lit: Layer | null;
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

interface PlacedLight {
  x: number;
  y: number;
  height: number;
  reach: number;
  color: readonly [red: number, green: number, blue: number];
  way: readonly [x: number, y: number];
  lean: number;
  castsShadows: boolean;
  carrier: number;
  isFixed: boolean;
}

interface CastPair {
  cast: StandingCast;
  channel: number;
  light: CastLight;
}

interface CastDraw {
  part: ShownPlace;
  cast: StandingCast;
  light: CastLight;
  view: { width: number; height: number };
  target: Layer;
  isLamp: boolean;
}

interface ReachedLight {
  light: PlacedLight;
  weight: number;
}

interface LiveLights {
  lights: readonly PlacedLight[];
  channels: readonly number[];
  pairs: readonly CastPair[];
}

interface SunLight {
  flat: readonly [number, number, number];
  vector: readonly [number, number, number];
  softness: number;
}

interface FrameFlash {
  color: string;
  strength: number;
  direction: number;
  elevation: number;
}

interface PictureLight {
  sun: SunLight;
  mood: ShadowMood;
  hasGround: boolean;
  hasSky: boolean;
  flash: FrameFlash | null;
}

interface Dust {
  program: WebGLProgram;
  seeds: WebGLBuffer;
  place: number;
  at: (name: string) => WebGLUniformLocation | null;
}

export type {
  CastDraw, CastLight, CastPair, Dust, FrameClock, FrameFlash, FrameLayers, FrameLight, FrameMask, FrameWeather, GlowEffect, LightFrame, LitPlace, LiveLights,
  Passes, PictureLight, PlacedLight, ReachedLight, RoomCone, RoomLook, SceneSlot, ShadowQuality, ShadowRenderer, ShownPlace, SpriteGlow, StandingCast,
  SunLight,
};

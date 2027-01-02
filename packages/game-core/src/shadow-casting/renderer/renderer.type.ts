/* @layer bridge-wasm @kind types */
import type { BurningFire, FireAir } from '../../real-fire';
import type { ShadowMood } from '../../shadow-casting-types';
import type { FlameNow } from '../flame-sway';
import type { Layer } from '../gl-passes';
import type { JoinedLand } from '../joined-land';
import type { LampPicture, LightScene } from '../height-scene';
import type { JoinedRoom } from './joined-room.type';
import type { SlidWall } from './slid-wall.type';
import type { LampSpot, StandingCast } from './standing-cast.type';
import type { FrameBlade, FrameClock, FrameFlash, FrameLight, FrameWeather, PlacedLight, PlainPicture, SpriteGlow, PixelPart } from './frame-light.type';

type FrameMask = PlainPicture;

interface LitPart {
  home: readonly [x: number, y: number];
  fires: readonly BurningFire[];
}

interface LitPlace {
  left: number;
  top: number;
  home: readonly [x: number, y: number];
  casts: readonly StandingCast[];
  fires: readonly BurningFire[];
  parts?: readonly LitPart[];
}

type LightColor = readonly [red: number, green: number, blue: number];

interface RoomDay {
  way: readonly [across: number, down: number];
  rise: number;
  soft: number;
  sun: LightColor;
  sky: LightColor;
  pane: LightColor;
  door: LightColor;
}

type WaterOver = (plain: PlainPicture) => TexImageSource | null;

interface RoomLook {
  slide: SlidWall | null;
  ambient: number;
  flames: number;
  base: LightColor;
  corners: number;
  lamps: number;
  fire: number;
  hidesBeyond: boolean;
  isClosing: boolean;
  day: RoomDay;
  plain: PlainPicture | null;
  waterOver: WaterOver | null;
  movedLamps: readonly LampPicture[];
}

interface LightFrame {
  picture: TexImageSource;
  isClean?: boolean;
  drawnBox?: readonly [left: number, top: number, right: number, bottom: number];
  goesOn?: boolean;
  circle?: readonly [x: number, y: number, halfWidth: number, halfHeight: number] | null;
  pictureBox?: readonly [left: number, top: number, width: number, height: number];
  view: { width: number; height: number };
  places: readonly LitPlace[];
  mask: FrameMask | null;
  mood: ShadowMood | null;
  room?: RoomLook;
  rooms?: readonly JoinedRoom[];
  lights: readonly FrameLight[];
  glows: readonly SpriteGlow[];
  air?: FireAir;
  blade?: FrameBlade | null;
  weather: FrameWeather;
  clock: FrameClock;
  dim?: { isIris: boolean; bright: number };
  flame: FlameNow;
  drift?: readonly [x: number, y: number];
  time: number;
  strength: number;
}

type ShadowQuality = 'high' | 'low';

interface ShadowRenderer {
  setScenes: (scenes: readonly LightScene[]) => void;
  setJoined: (land: JoinedLand | null) => void;
  prepareOutdoor: (land: JoinedLand) => void;
  prepareJoined: (land: Pick<JoinedLand, 'window' | 'isInside'>) => boolean;
  quality: () => ShadowQuality;
  prepareScene: (scene: LightScene) => void;
  changeScene: (before: LightScene, now: LightScene, part: PixelPart) => void;
  setQuality: (quality: ShadowQuality) => void;
  resize: (width: number, height: number) => void;
  render: (frame: LightFrame) => void;
  cover: (view: Pick<LightFrame, 'picture'> & { width: number; height: number }, mask: FrameMask) => void;
  clear: () => void;
  dispose: () => void;
}

type SceneTextures = {
  surface: WebGLTexture;
  plan: WebGLTexture;
  marks: WebGLTexture;
  marksAndLand: WebGLTexture;
  glass: WebGLTexture;
  added: WebGLTexture;
  tint: WebGLTexture;
  windows: WebGLTexture;
};

type BakedLayers = {
  raw: Layer | null;
  light: Layer | null;
  seam: Layer | null;
  shape: Layer | null;
  flash: Layer | null;
  shade: Layer | null;
  tint: Layer | null;
  lamps: Layer | null;
  beams: Layer | null;
};

type FrameLayers = {
  casts: Layer | null;
  tints: Layer | null;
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
  baked: { pending: { key: string; top: number } | null; light: string; seam: string; flash: string; lamps: string; beams: string };
  shownFrom: number | null;
  goneFrom: number | null;
}

interface ShownPlace {
  slot: SceneSlot;
  scene: LightScene;
  place: LitPlace;
  share: number;
  seam: number;
  isGone: boolean;
}

interface CastLight {
  flat: readonly [number, number, number];
  share: number;
  lamp: { height: number; away: number; reach: number } | null;
}

interface CastPair {
  cast: StandingCast;
  channel: number;
  light: CastLight;
}

type CastUse = 'sun' | 'channel' | 'tint';

interface CastDraw {
  part: ShownPlace;
  cast: StandingCast;
  light: CastLight;
  frame: LightFrame;
  target: Layer;
  use: CastUse;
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
  place: () => number;
  at: (name: string) => WebGLUniformLocation | null;
}

interface SkyBake {
  into: 'light' | 'flash';
  isAhead?: boolean;
}

export type {
  CastDraw, CastLight, CastPair, Dust, FrameLayers, FrameMask, LampSpot, LightColor, LightFrame, LitPlace, LiveLights, PictureLight, RoomDay, RoomLook,
  SceneSlot, ShadowQuality, ShadowRenderer, ShownPlace, StandingCast, SkyBake, SunLight, WaterOver,
};

/* @layer bridge-wasm @kind types */
import type { Layer } from '../gl-passes';
import type { FrameClock, FrameFlash, FrameWeather, ShadowQuality, ShownPlace, SpriteGlow } from '../renderer';

interface DoorInputs {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  picture: WebGLTexture;
  mask: WebGLTexture;
  places: readonly ShownPlace[];
  view: { width: number; height: number };
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
  goesOn: boolean;
  time: number;
  strength: number;
  quality: ShadowQuality;
  clock: FrameClock;
  weather: FrameWeather;
}

interface LitDoorInputs extends DoorInputs {
  lit: WebGLTexture;
}

interface DoorPass {
  prepareExit?: () => void;
  isNeeded: (inputs: DoorInputs) => boolean;
}

interface GroundPass {
  prepareExit?: () => void;
  isNeeded: (inputs: DoorInputs) => boolean;
  draw: (inputs: DoorInputs, targets: { paint: Layer; relief: Layer }) => void;
  dispose: () => void;
}

interface SkyPass {
  isNeeded: (inputs: DoorInputs) => boolean;
  draw: (inputs: DoorInputs, target: Layer) => void;
  flash?: (inputs: DoorInputs) => FrameFlash | null;
  dispose: () => void;
}

interface AirPass {
  isNeeded: (inputs: DoorInputs) => boolean;
  draw: (inputs: LitDoorInputs) => void;
  dispose: () => void;
}

interface GlowPass {
  draw: (inputs: DoorInputs, glows: readonly SpriteGlow[]) => void;
  dispose: () => void;
}

type MakePass<T> = (gl: WebGL2RenderingContext, quad: WebGLBuffer) => T | null;

interface Doors {
  ground: readonly GroundPass[];
  sky: readonly SkyPass[];
  glow: readonly GlowPass[];
  air: readonly AirPass[];
}

export type { AirPass, DoorInputs, DoorPass, Doors, GlowPass, GroundPass, MakePass, SkyPass };

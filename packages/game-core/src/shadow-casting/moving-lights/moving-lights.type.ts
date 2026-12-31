/* @layer bridge-wasm @kind types */
import type { LightKind, ShadowCastingProject } from '../../shadow-casting-types';
import type { BladeNow } from '../../sword-glow';
import type { CoreLightFrame } from '../core-frame';
import type { FlameNow } from '../flame-sway';
import type { FrameLight, SpriteGlow } from '../renderer';

interface MovingLight {
  id: string;
  kind: string;
  x: number;
  y: number;
  lift: number;
  way: readonly [x: number, y: number] | null;
  share: number;
  carrier: number;
  isItself: boolean;
  isPlain: boolean;
  isCovered?: boolean;
  quickness?: number;
}

interface LightSourceFrame {
  blade?: BladeNow | null;
  night: number;
  core: CoreLightFrame;
  project: ShadowCastingProject;
  flame: FlameNow;
  time: number;
}

interface FoundLights {
  lights: readonly MovingLight[];
  glows: readonly SpriteGlow[];
}

interface LightSource {
  kinds: () => readonly LightKind[];
  find: (frame: LightSourceFrame) => FoundLights;
}

interface LinkFlame {
  angle: number;
  x: number;
  y: number;
}

interface KeptLight {
  light: MovingLight;
  fade: number;
}

interface MixedLights {
  lights: readonly FrameLight[];
  glows: readonly SpriteGlow[];
}

interface LightMixer {
  mix: (frame: LightSourceFrame) => MixedLights;
  clear: () => void;
}

export type { FoundLights, KeptLight, LightMixer, LightSource, LightSourceFrame, LinkFlame, MixedLights, MovingLight };

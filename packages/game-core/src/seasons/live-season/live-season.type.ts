/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { LeafPatch } from '../leaf-paint';
import type { SeasonSetting } from '../season-calendar';
import type { SeasonLand } from '../season-land';
import type { SeasonScene } from '../season-paint';

interface SeasonView {
  core: CoreLightFrame;
  colors: CoreColors;
  project: ShadowCastingProject;
  setting: SeasonSetting;
  hasLeaves: boolean;
  litHour: number | null;
  dayMinutes: number;
  left: number;
  top: number;
  time: number;
}

interface LiveSeason {
  follow: (view: SeasonView) => SeasonScene | null;
  rest: () => void;
}

interface LeafLook {
  core: CoreLightFrame;
  lands: readonly SeasonLand[];
  shown: readonly SeasonLand[];
  left: number;
  top: number;
  time: number;
  share: number;
  isSpring: boolean;
  isPlaying: boolean;
}

interface OwnPatch extends LeafPatch {
  area: number;
  isSpring: boolean;
}

interface LiveLeaves {
  follow: (look: LeafLook) => { patches: readonly LeafPatch[]; kept: number };
  rest: () => void;
}

export type { LeafLook, LiveLeaves, LiveSeason, OwnPatch, SeasonView };

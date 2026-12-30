/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { SeasonSetting } from '../season-calendar';
import type { SeasonScene } from '../season-paint';

interface SeasonView {
  core: CoreLightFrame;
  colors: CoreColors;
  project: ShadowCastingProject;
  setting: SeasonSetting;
  dayMinutes: number;
  left: number;
  top: number;
  time: number;
}

interface LiveSeason {
  follow: (view: SeasonView) => SeasonScene | null;
  rest: () => void;
}

export type { LiveSeason, SeasonView };

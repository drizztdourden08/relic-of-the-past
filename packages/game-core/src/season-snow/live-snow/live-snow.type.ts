/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { SeasonSetting } from '../../seasons/season-calendar';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { SnowFallScene } from '../snow-fall';
import type { SnowScene } from '../snow-paint';

interface SnowView {
  core: CoreLightFrame;
  colors: CoreColors;
  project: ShadowCastingProject;
  setting: SeasonSetting;
  isLit: boolean;
  hour: number;
  shower: number;
  left: number;
  top: number;
  time: number;
}

interface SnowShown {
  scene: SnowScene;
  fall: SnowFallScene | null;
}

interface LiveSnow {
  follow: (view: SnowView) => SnowShown | null;
  rest: () => void;
}

export type { LiveSnow, SnowShown, SnowView };

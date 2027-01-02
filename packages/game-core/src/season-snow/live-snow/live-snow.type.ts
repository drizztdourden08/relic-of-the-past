/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { SeasonSetting, SeasonShares } from '../../seasons/season-calendar';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreCast, CoreLightFrame } from '../../shadow-casting/core-frame';
import type { SnowFallScene } from '../snow-fall';
import type { SnowScene } from '../snow-paint';
import type { createCoverField } from './create-cover-field';

interface SnowView {
  core: CoreLightFrame;
  colors: CoreColors;
  project: ShadowCastingProject;
  setting: SeasonSetting;
  isLit: boolean;
  hour: number;
  shower: number;
  rain: number;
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

interface FieldMoment {
  casts: readonly CoreCast[];
  view: { left: number; top: number; width: number; height: number };
  amount: number;
  fall: number;
  ticks: number;
  isWet: boolean;
}

type CoverFieldNow = ReturnType<typeof createCoverField>;

interface SnowDay {
  shares: SeasonShares;
  amount: number;
  firstFall: number;
  isNear: boolean;
}

export type { CoverFieldNow, FieldMoment, LiveSnow, SnowDay, SnowShown, SnowView };

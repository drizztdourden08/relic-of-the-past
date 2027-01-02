/* @layer bridge-wasm @kind types */
import type { FlameNow } from '../../shadow-casting/flame-sway';
import type { Trail } from '../mist';
import type { ShowerChance, ShowerPlace, ShowerState } from '../showers';
import type { Flash, StormClock } from '../storm';
import type { Air, Wind } from '../wind';

interface WeatherState {
  time: number;
  area: number;
  rain: number;
  snow: number;
  dark: number;
  gloom: number;
  wet: number;
  pools: number;
  soaks: number;
  clouds: number;
  cover: number;
  dusk: number;
  mist: number;
  canopy: number;
  grove: number;
  gather: number;
  relic: number;
  gleam: number;
  night: number;
  colors: number;
  open: number;
  isDarkWorld: boolean;
  link: readonly [x: number, y: number];
  hasLamp: boolean;
  flame: FlameNow;
  trail: Trail;
  wind: Wind;
  storm: StormClock;
  flash: Flash;
  shower: ShowerState;
  place: ShowerPlace;
  hasOwnBed: boolean;
}

interface WeatherParts {
  canopy: boolean;
  mist: boolean;
  showers: boolean;
  wetGround: boolean;
  lightning: boolean;
  groveRays: boolean;
  clouds: boolean;
}

interface SkyWish {
  dark: number;
  isSoaked: boolean;
  cold: number;
}

interface NextFrame {
  time: number;
  isGentle: boolean;
  hour: number | null;
  chance: ShowerChance;
  gapMs?: number;
  parts: WeatherParts;
  cold: number;
  air: Air;
  flame: FlameNow;
}

interface LayerStep {
  passed: number;
  wanted?: number | undefined;
}

interface FrameMark {
  set: (time: number, share: number) => void;
  of: (time: number) => number;
}

interface WeatherNow {
  at: (time: number) => WeatherState;
  latest: () => WeatherState;
  markWaves: (time: number) => void;
  hasWaves: (time: number) => boolean;
  setGentle: (isGentle: boolean) => void;
  setHour: (hour: number | null) => void;
  setFlame: (flame: FlameNow) => void;
  setShowers: (chance: ShowerChance, gapMinutes: number) => void;
  setCold: (share: number) => void;
  setParts: (parts: Partial<WeatherParts>) => void;
  setAir: (air: Air) => void;
  markLit: (time: number, strength: number) => void;
  litShare: (time: number) => number;
  reset: () => void;
}

type WeatherWish = Omit<NextFrame, 'time'>;

export type { FrameMark, LayerStep, NextFrame, SkyWish, WeatherNow, WeatherParts, WeatherState, WeatherWish };

/* @layer bridge-wasm @kind types */
import type { Trail } from '../mist';
import type { ShowerChance, ShowerPlace, ShowerState } from '../showers';
import type { Flash, StormClock } from '../storm';
import type { Wind } from '../wind';

interface WeatherState {
  time: number;
  area: number;
  rain: number;
  dark: number;
  gloom: number;
  wet: number;
  pools: number;
  clouds: number;
  mist: number;
  canopy: number;
  open: number;
  isDarkWorld: boolean;
  link: readonly [x: number, y: number];
  hasLamp: boolean;
  trail: Trail;
  wind: Wind;
  storm: StormClock;
  flash: Flash;
  shower: ShowerState;
  place: ShowerPlace;
  hasOwnBed: boolean;
}

interface WeatherNow {
  at: (time: number) => WeatherState;
  latest: () => WeatherState;
  markWaves: (time: number) => void;
  hasWaves: (time: number) => boolean;
  setGentle: (isGentle: boolean) => void;
  setShowers: (chance: ShowerChance) => void;
  markLit: (time: number, strength: number) => void;
  litShare: (time: number) => number;
  reset: () => void;
}

interface WeatherWish {
  isGentle: boolean;
  chance: ShowerChance;
}

export type { WeatherNow, WeatherState, WeatherWish };

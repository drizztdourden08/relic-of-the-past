/* @layer bridge-wasm @kind types */
import type { Trail } from '../mist';
import type { Flash, StormClock } from '../storm';
import type { Wind } from '../wind';

interface WeatherState {
  time: number;
  area: number;
  rain: number;
  clouds: number;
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
  trail: Trail;
  wind: Wind;
  storm: StormClock;
  flash: Flash;
}

interface NextFrame {
  time: number;
  isGentle: boolean;
  hour: number | null;
}

interface WeatherNow {
  at: (time: number) => WeatherState;
  latest: () => WeatherState;
  markWaves: (time: number) => void;
  hasWaves: (time: number) => boolean;
  setGentle: (isGentle: boolean) => void;
  setHour: (hour: number | null) => void;
  markLit: (time: number, strength: number) => void;
  litShare: (time: number) => number;
  reset: () => void;
}

export type { NextFrame, WeatherNow, WeatherState };

/* @layer bridge-wasm @kind types */
import type { ShowerPlace } from '../showers/showers.type';

type WeatherKind = 'rain' | 'mist' | 'canopy';

interface Pedestal {
  step: number;
  hasSword: boolean;
}

interface CoreWeather {
  hidden: ReadonlySet<WeatherKind>;
  isCovered: boolean;
  area: number;
  stage: number;
  clock: number;
  brightness: number;
  link: readonly [x: number, y: number];
  hasLamp: boolean;
  pedestal: Pedestal;
  colors: number;
  around: number;
  place: ShowerPlace;
  hasStoryWeather: boolean;
  hasOwnBed: boolean;
}

export type { CoreWeather, WeatherKind };

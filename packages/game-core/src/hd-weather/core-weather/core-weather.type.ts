/* @layer bridge-wasm @kind types */
import type { ShowerPlace } from '../showers/showers.type';

type WeatherKind = 'rain' | 'mist' | 'canopy';

interface CoreWeather {
  hidden: ReadonlySet<WeatherKind>;
  isCovered: boolean;
  area: number;
  stage: number;
  clock: number;
  brightness: number;
  link: readonly [x: number, y: number];
  hasLamp: boolean;
  around: number;
  place: ShowerPlace;
  hasStoryWeather: boolean;
  hasOwnBed: boolean;
}

export type { CoreWeather, WeatherKind };

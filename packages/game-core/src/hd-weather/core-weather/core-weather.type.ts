/* @layer bridge-wasm @kind types */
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
}

export type { CoreWeather, WeatherKind };

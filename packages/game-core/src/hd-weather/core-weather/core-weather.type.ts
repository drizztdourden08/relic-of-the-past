/* @layer bridge-wasm @kind types */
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
}

export type { CoreWeather, Pedestal, WeatherKind };

/* @layer bridge-wasm @kind logic */
import { WEATHER_BITS } from './core-weather.constants';
import type { WeatherKind } from './core-weather.type';

const isKind = (name: string): name is WeatherKind => name in WEATHER_BITS;

const kindsOf = (bits: number): ReadonlySet<WeatherKind> =>
  new Set(Object.keys(WEATHER_BITS).filter(isKind).filter((kind) => (bits & WEATHER_BITS[kind]) !== 0));

export { kindsOf };

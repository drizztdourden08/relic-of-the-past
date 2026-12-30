/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import { WATCH_BIT, WEATHER_BITS } from './core-weather.constants';
import type { WeatherKind } from './core-weather.type';

const armHdWeather = (kinds: readonly WeatherKind[] | null): void => {
  const bits = kinds === null ? 0 : kinds.reduce((sum, kind) => sum | WEATHER_BITS[kind], WATCH_BIT);
  callWhenRunning<void>(undefined, (mod) => { mod.ccall('WasmHdWeatherArm', null, ['number'], [bits]); });
};

export { armHdWeather };

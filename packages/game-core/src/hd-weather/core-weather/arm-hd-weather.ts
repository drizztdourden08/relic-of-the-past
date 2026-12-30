/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import { WEATHER_BITS } from './core-weather.constants';
import type { WeatherKind } from './core-weather.type';

const armHdWeather = (kinds: readonly WeatherKind[]): void => {
  const bits = kinds.reduce((sum, kind) => sum | WEATHER_BITS[kind], 0);
  callWhenRunning<void>(undefined, (mod) => { mod.ccall('WasmHdWeatherArm', null, ['number'], [bits]); });
};

export { armHdWeather };

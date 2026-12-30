/* @layer bridge-wasm @kind logic */
import { readCoreWeather } from '../core-weather';
import { nextWeather } from './next-weather';
import { NO_WEATHER } from './weather-now.constants';
import type { WeatherNow, WeatherState } from './weather-now.type';

const createWeatherNow = (): WeatherNow => {
  const now: { state: WeatherState; isGentle: boolean; hour: number | null; lit: { time: number; strength: number }; waveTime: number } =
    { state: NO_WEATHER, isGentle: false, hour: null, lit: { time: -1, strength: 0 }, waveTime: -1 };
  return {
    latest: () => now.state,
    markWaves: (time) => { now.waveTime = time; },
    hasWaves: (time) => now.waveTime === time,
    at: (time) => {
      if (now.state.time === time) return now.state;
      const core = readCoreWeather();
      now.state = core ? nextWeather(now.state, core, { time, isGentle: now.isGentle, hour: now.hour }) : { ...NO_WEATHER, wind: now.state.wind, time };
      return now.state;
    },
    setGentle: (isGentle) => { now.isGentle = isGentle; },
    setHour: (hour) => { now.hour = hour; },
    markLit: (time, strength) => { now.lit = { time, strength }; },
    litShare: (time) => (now.lit.time === time ? now.lit.strength : 0),
    reset: () => { now.state = { ...NO_WEATHER, wind: now.state.wind }; },
  };
};

export { createWeatherNow };

/* @layer bridge-wasm @kind logic */
import { NO_FLAME } from '../../shadow-casting/flame-sway';
import { readCoreWeather } from '../core-weather';
import { CALM_AIR } from '../wind';
import { createFrameMark } from './create-frame-mark';
import { nextWeather } from './next-weather';
import { ALL_PARTS, MINUTE_MS, NO_WEATHER } from './weather-now.constants';
import type { WeatherNow, WeatherState, WeatherWish } from './weather-now.type';

const createWeatherNow = (): WeatherNow => {
  const lit = createFrameMark(), waves = createFrameMark();
  const now: { state: WeatherState; wish: WeatherWish } =
    { state: NO_WEATHER, wish: { isGentle: false, hour: null, chance: 'off', parts: ALL_PARTS, cold: 0, air: CALM_AIR, flame: NO_FLAME } };
  return {
    latest: () => now.state,
    markWaves: (time) => { waves.set(time, 1); },
    hasWaves: (time) => waves.of(time) > 0,
    at: (time) => {
      if (now.state.time === time) return now.state;
      const core = readCoreWeather();
      now.state = core ? nextWeather(now.state, core, { time, ...now.wish }) : { ...NO_WEATHER, wind: now.state.wind, time };
      return now.state;
    },
    setGentle: (isGentle) => { now.wish.isGentle = isGentle; },
    setHour: (hour) => { now.wish.hour = hour; },
    setFlame: (flame) => { now.wish.flame = flame; },
    setShowers: (chance, gapMinutes) => { Object.assign(now.wish, { chance, gapMs: gapMinutes * MINUTE_MS }); },
    setCold: (share) => { now.wish.cold = share; },
    setParts: (parts) => { now.wish.parts = { ...now.wish.parts, ...parts }; },
    setAir: (air) => { now.wish.air = air; },
    markLit: lit.set,
    litShare: lit.of,
    reset: () => { now.state = { ...NO_WEATHER, wind: now.state.wind }; },
  };
};

export { createWeatherNow };

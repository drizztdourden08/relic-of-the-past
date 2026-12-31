/* @layer bridge-wasm @kind logic */
import { NO_FLAME } from '../../shadow-casting/flame-sway';
import { readCoreWeather } from '../core-weather';
import { CALM_AIR } from '../wind';
import { nextWeather } from './next-weather';
import { ALL_PARTS, NO_WEATHER } from './weather-now.constants';
import type { WeatherNow, WeatherState, WeatherWish } from './weather-now.type';

const createWeatherNow = (): WeatherNow => {
  const now: { state: WeatherState; wish: WeatherWish; lit: { time: number; strength: number }; waveTime: number } =
    { state: NO_WEATHER, wish: { isGentle: false, hour: null, chance: 'off', parts: ALL_PARTS, cold: 0, air: CALM_AIR, flame: NO_FLAME }, lit: { time: -1, strength: 0 }, waveTime: -1 };
  return {
    latest: () => now.state,
    markWaves: (time) => { now.waveTime = time; },
    hasWaves: (time) => now.waveTime === time,
    at: (time) => {
      if (now.state.time === time) return now.state;
      const core = readCoreWeather();
      now.state = core ? nextWeather(now.state, core, { time, ...now.wish }) : { ...NO_WEATHER, wind: now.state.wind, time };
      return now.state;
    },
    setGentle: (isGentle) => { now.wish.isGentle = isGentle; },
    setHour: (hour) => { now.wish.hour = hour; },
    setFlame: (flame) => { now.wish.flame = flame; },
    setShowers: (chance) => { now.wish.chance = chance; },
    setCold: (share) => { now.wish.cold = share; },
    setParts: (parts) => { now.wish.parts = { ...now.wish.parts, ...parts }; },
    setAir: (air) => { now.wish.air = air; },
    markLit: (time, strength) => { now.lit = { time, strength }; },
    litShare: (time) => (now.lit.time === time ? now.lit.strength : 0),
    reset: () => { now.state = { ...NO_WEATHER, wind: now.state.wind }; },
  };
};

export { createWeatherNow };

/* @layer bridge-wasm @kind logic */
import { nextStormClock } from '../storm';
import { blowOn } from '../wind';
import { FADE_PER_MS, LONGEST_STEP_MS } from './live-weather.constants';
import type { LiveWeatherFrame, WeatherState } from './live-weather.type';

const nextWeather = (before: WeatherState, { core, time }: LiveWeatherFrame): WeatherState => {
  const passed = Math.min(LONGEST_STEP_MS, time - before.lastTime);
  const isRaining = core.hidden.has('rain');
  const isCut = core.area !== before.area && core.area < 0;
  const faded = isCut ? 0 : Math.max(0, before.rain - passed * FADE_PER_MS);
  const rain = isRaining ? 1 : faded;
  return {
    rain,
    wind: blowOn(before.wind, rain, { time, passed }),
    storm: nextStormClock(before.storm, core.clock),
    lastTime: time,
    area: core.area,
  };
};

export { nextWeather };

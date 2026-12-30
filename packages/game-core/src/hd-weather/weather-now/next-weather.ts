/* @layer bridge-wasm @kind logic */
import type { CoreWeather } from '../core-weather';
import { flashOf, nextStormClock, NO_FLASH } from '../storm';
import { blowOn } from '../wind';
import { cloudShare } from './cloud-share';
import { DARK_WORLD_BIT, FADE_PER_MS, LONGEST_STEP_MS, NO_AREA } from './weather-now.constants';
import type { WeatherState } from './weather-now.type';

const rainOf = (before: WeatherState, { area, hidden }: CoreWeather, passed: number): number => {
  if (area === NO_AREA) return 0;
  return hidden.has('rain') ? 1 : Math.max(0, before.rain - passed * FADE_PER_MS);
};

const nextWeather = (before: WeatherState, core: CoreWeather, frame: { time: number; isGentle: boolean }): WeatherState => {
  const { time, isGentle } = frame, { area, brightness, clock, hasLamp, hidden, link } = core;
  const passed = Math.min(LONGEST_STEP_MS, Math.max(0, time - before.time));
  const rain = rainOf(before, core, passed), storm = nextStormClock(before.storm, clock);
  return {
    time, area, rain, link, hasLamp, storm,
    clouds: cloudShare(before.clouds, core, passed),
    open: brightness,
    isDarkWorld: area !== NO_AREA && (area & DARK_WORLD_BIT) !== 0,
    wind: blowOn(before.wind, rain, { time, passed }),
    flash: hidden.has('rain') ? flashOf(storm, isGentle) : NO_FLASH,
  };
};

export { nextWeather };

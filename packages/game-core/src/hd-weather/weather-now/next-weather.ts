/* @layer bridge-wasm @kind logic */
import type { CoreWeather } from '../core-weather';
import { nextGrove } from '../grove';
import { nextTrail } from '../mist';
import { flashOf, mountainFlash, nextStormClock } from '../storm';
import { blowOn } from '../wind';
import { cloudShare } from './cloud-share';
import { layerShare } from './layer-share';
import { DARK_WORLD_BIT, LONGEST_STEP_MS, NO_AREA } from './weather-now.constants';
import type { WeatherState } from './weather-now.type';

interface NextFrame {
  time: number;
  isGentle: boolean;
  hour: number | null;
}

const nextWeather = (before: WeatherState, core: CoreWeather, { time, isGentle, hour }: NextFrame): WeatherState => {
  const { area, brightness, clock, hasLamp, hidden, link } = core;
  const passed = Math.min(LONGEST_STEP_MS, Math.max(0, time - before.time));
  const rain = layerShare('rain', before.rain, core, passed), storm = nextStormClock(before.storm, clock);
  return {
    time, area, rain, link, hasLamp, storm,
    mist: layerShare('mist', before.mist, core, passed),
    canopy: layerShare('canopy', before.canopy, core, passed),
    ...nextGrove(before, core, { passed, isGentle, hour }),
    clouds: cloudShare(before.clouds, core, passed),
    trail: nextTrail(before.trail, link, passed),
    open: brightness,
    isDarkWorld: area !== NO_AREA && (area & DARK_WORLD_BIT) !== 0,
    wind: blowOn(before.wind, rain, { time, passed }),
    flash: hidden.has('rain') ? flashOf(storm, isGentle) : mountainFlash(storm, area, isGentle),
  };
};

export { nextWeather };

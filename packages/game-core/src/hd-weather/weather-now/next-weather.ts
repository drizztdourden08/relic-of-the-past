/* @layer bridge-wasm @kind logic */
import type { CoreWeather } from '../core-weather';
import { nextTrail } from '../mist';
import { nextShower } from '../showers';
import { flashOf, mountainFlash, nextStormClock } from '../storm';
import { blowOn } from '../wind';
import { cloudShare } from './cloud-share';
import { layerShare } from './layer-share';
import { showerFlash } from './shower-flash';
import { shownSky } from './shown-sky';
import { DARK_WORLD_BIT, LONGEST_STEP_MS, NO_AREA } from './weather-now.constants';
import type { WeatherState, WeatherWish } from './weather-now.type';

const nextWeather = (before: WeatherState, core: CoreWeather, frame: WeatherWish & { time: number }): WeatherState => {
  const { time, isGentle, chance } = frame, { area, around, brightness, clock, hasLamp, hasOwnBed, hidden, link, place, stage } = core;
  const passed = Math.min(LONGEST_STEP_MS, Math.max(0, time - before.time));
  const dark = layerShare('rain', before.dark, core, passed), storm = nextStormClock(before.storm, clock);
  const shower = nextShower(before.shower, { area: around, stage, isCovered: core.hasStoryWeather }, { now: Date.now(), passed, chance });
  const sky = shownSky(place, dark, shower);
  const storyFlash = hidden.has('rain') ? flashOf(storm, isGentle) : mountainFlash(storm, area, isGentle);
  return {
    time, area, link, hasLamp, storm, dark, shower, place, hasOwnBed, ...sky,
    mist: layerShare('mist', before.mist, core, passed),
    canopy: layerShare('canopy', before.canopy, core, passed),
    clouds: cloudShare(before.clouds, core, passed),
    trail: nextTrail(before.trail, link, passed),
    open: brightness,
    isDarkWorld: area !== NO_AREA && (area & DARK_WORLD_BIT) !== 0,
    wind: blowOn(before.wind, sky.rain, { time, passed }),
    flash: storyFlash.strength > 0 ? storyFlash : showerFlash(place, shower, isGentle),
  };
};

export { nextWeather };

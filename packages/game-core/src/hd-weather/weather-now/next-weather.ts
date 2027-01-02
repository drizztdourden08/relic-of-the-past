/* @layer bridge-wasm @kind logic */
import { nextCover } from '../cloud-cover';
import type { CoreWeather } from '../core-weather';
import { nightShare } from '../../shadow-casting/day-cycle';
import { nextGrove, NO_GROVE } from '../grove';
import { nextTrail } from '../mist';
import { nextShower } from '../showers';
import { flashOf, mountainFlash, nextStormClock, NO_FLASH } from '../storm';
import { followWind } from '../wind';
import { cloudShare } from './cloud-share';
import { layerShare } from './layer-share';
import { showerFlash } from './shower-flash';
import { shownSky } from './shown-sky';
import { strongerFlash } from './stronger-flash';
import { DARK_WORLD_BIT, LONGEST_STEP_MS, LOST_WOODS, WOODS_MIST, NO_AREA } from './weather-now.constants';
import type { NextFrame, WeatherState } from './weather-now.type';

const nextWeather = (before: WeatherState, core: CoreWeather, { time, isGentle, hour, chance, gapMs, parts, cold, air, flame }: NextFrame): WeatherState => {
  const { area, around, brightness, clock, hasLamp, hasOwnBed, hidden, link, place, stage } = core;
  const passed = Math.min(LONGEST_STEP_MS, Math.max(0, time - before.time));
  // The native forest chooses fog or canopy according to story progress. The enhanced woods use both.
  const inWoods = area === LOST_WOODS && place === 'open';
  const dark = layerShare('rain', before.dark, core, passed), storm = nextStormClock(before.storm, clock);
  const scene = { area: around, stage, isCovered: core.hasStoryWeather }, step = { now: Date.now(), passed, chance: parts.showers ? chance : 'off', gapMs } as const;
  const shower = nextShower(before.shower, scene, step), sky = shownSky(place, shower, { dark, isSoaked: parts.wetGround, cold });
  const showerBolt = cold < 1 ? showerFlash(place, shower, isGentle) : NO_FLASH, storyFlash = hidden.has('rain') ? flashOf(storm, isGentle) : mountainFlash(storm, area, isGentle);
  return {
    time, area, link, hasLamp, flame, storm, dark, shower, place, hasOwnBed, ...sky,
    mist: layerShare('mist', before.mist, core, passed, inWoods ? (parts.mist ? WOODS_MIST : 0) : undefined),
    canopy: layerShare('canopy', before.canopy, core, passed, inWoods ? (parts.canopy ? 1 : 0) : undefined),
    ...(parts.groveRays ? nextGrove(before, core, { passed, isGentle, hour }) : NO_GROVE),
    clouds: parts.clouds ? cloudShare(before.clouds, core, passed) : 0,
    cover: nextCover(before.shower.isKnown ? before.cover : null, scene, step),
    dusk: hour === null ? 0 : nightShare(hour),
    trail: nextTrail(before.trail, link, passed),
    open: brightness,
    isDarkWorld: area !== NO_AREA && (area & DARK_WORLD_BIT) !== 0,
    wind: followWind(before.wind, air, passed),
    flash: parts.lightning ? strongerFlash(storyFlash, showerBolt) : NO_FLASH,
  };
};

export { nextWeather };

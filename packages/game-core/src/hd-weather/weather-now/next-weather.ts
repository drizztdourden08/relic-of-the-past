/* @layer bridge-wasm @kind logic */
import { nextCover } from '../cloud-cover';
import type { CoreWeather } from '../core-weather';
import { nightShare } from '../../shadow-casting/day-cycle';
import { nextGrove, NO_GROVE } from '../grove';
import { nextTrail } from '../mist';
import { nextShower } from '../showers';
import { nextStormClock } from '../storm';
import { followWind } from '../wind';
import { cloudShare } from './cloud-share';
import { flashNow } from './flash-now';
import { layerShare } from './layer-share';
import { shownSky } from './shown-sky';
import { DARK_WORLD_BIT, LONGEST_STEP_MS, NO_AREA } from './weather-now.constants';
import type { NextFrame, WeatherState } from './weather-now.type';
import { woodsCover } from './woods-cover';

const nextWeather = (before: WeatherState, core: CoreWeather, frame: NextFrame): WeatherState => {
  const { time, isGentle, hour, chance, gapMs, parts, cold, air, flame } = frame;
  const { area, around, brightness, clock, hasLamp, hasOwnBed, link, place, stage } = core;
  const passed = Math.min(LONGEST_STEP_MS, Math.max(0, time - before.time));
  const woods = woodsCover(core, parts);
  const dark = layerShare('rain', before.dark, core, { passed }), storm = nextStormClock(before.storm, clock);
  const scene = { area: around, stage, isCovered: core.hasStoryWeather }, step = { now: Date.now(), passed, chance: parts.showers ? chance : 'off', gapMs } as const;
  const shower = nextShower(before.shower, scene, step), sky = shownSky(place, shower, { dark, isSoaked: parts.wetGround, cold });
  return {
    time, area, link, hasLamp, flame, storm, dark, shower, place, hasOwnBed, ...sky,
    mist: layerShare('mist', before.mist, core, { passed, wanted: woods.mist }),
    canopy: layerShare('canopy', before.canopy, core, { passed, wanted: woods.canopy }),
    ...(parts.groveRays ? nextGrove(before, core, { passed, isGentle, hour }) : NO_GROVE),
    clouds: parts.clouds ? cloudShare(before.clouds, core, passed) : 0,
    cover: nextCover(before.shower.isKnown ? before.cover : null, scene, step),
    dusk: hour === null ? 0 : nightShare(hour),
    trail: nextTrail(before.trail, link, passed),
    open: brightness,
    isDarkWorld: area !== NO_AREA && (area & DARK_WORLD_BIT) !== 0,
    wind: followWind(before.wind, air, passed),
    flash: flashNow(core, storm, shower, frame),
  };
};

export { nextWeather };

/* @layer bridge-wasm @kind constants */
import { NO_FLAME } from '../../shadow-casting/flame-sway';
import { NO_SHOWER } from '../showers';
import { NEW_STORM, NO_FLASH } from '../storm';
import { STILL } from '../wind';
import type { WeatherParts, WeatherState } from './weather-now.type';

const FADE_PER_MS = 1 / 700;
const CLOUD_FADE_PER_MS = 1 / 2600;
const LOST_WOODS = 0;
const WOODS_MIST = 0.35;
const SWORD_GROVE = 0x80;
const LONGEST_STEP_MS = 100;
const DARK_WORLD_BIT = 0x40;
const MINUTE_MS = 60_000;
const NO_AREA = -1;
const FRAMES_PER_MS = 60 / 1000;
const TIME_ROUND_MS = 3_600_000;
const ALL_PARTS: WeatherParts = { canopy: true, mist: true, showers: true, wetGround: true, lightning: true, groveRays: true, clouds: true };
const NO_WEATHER: WeatherState = {
  time: -1, area: NO_AREA, rain: 0, snow: 0, dark: 0, gloom: 0, wet: 0, pools: 0, soaks: 1, clouds: 0, cover: 0, dusk: 0, mist: 0, canopy: 0, grove: 0, gather: 0, relic: 0, gleam: 0, night: 0, colors: 0,
  open: 0, isDarkWorld: false, link: [0, 0], hasLamp: false, flame: NO_FLAME, trail: [], wind: STILL, storm: NEW_STORM, flash: NO_FLASH,
  shower: NO_SHOWER, place: 'elsewhere', hasOwnBed: false,
};

export { ALL_PARTS, CLOUD_FADE_PER_MS, DARK_WORLD_BIT, FADE_PER_MS, FRAMES_PER_MS, LONGEST_STEP_MS, LOST_WOODS, MINUTE_MS, WOODS_MIST, NO_AREA, NO_WEATHER, SWORD_GROVE, TIME_ROUND_MS };

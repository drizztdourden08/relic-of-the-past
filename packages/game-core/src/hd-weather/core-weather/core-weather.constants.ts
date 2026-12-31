/* @layer bridge-wasm @kind constants */
import type { ShowerPlace } from '../showers/showers.type';
import type { WeatherKind } from './core-weather.type';

const HEADER = {
  hidden: 0, overlay: 1, area: 2, stage: 3, clock: 4, brightness: 5, linkX: 6, linkY: 7, hasLamp: 8, pedestal: 9, colors: 10, around: 11, place: 12, ambient: 13,
} as const;
const HEADER_WORDS = 14;
const INDOORS = -1;
const PLACES: readonly ShowerPlace[] = ['open', 'nearDoor', 'map', 'elsewhere'];
const FULL_BRIGHTNESS = 15;
const FULL_COLORS = 256;
const COVERING_OVERLAYS: ReadonlySet<number> = new Set([0x93, 0x94, 0x97, 0x9f]);
const STORY_OVERLAYS: ReadonlySet<number> = new Set([...COVERING_OVERLAYS, 0x9d]);
const QUIET_BEDS: ReadonlySet<number> = new Set([0, 1, 3, 5]);
const PEDESTAL_STEP = 15;
const PEDESTAL_OTHER_ITEM = 16;
const WEATHER_BITS: Readonly<Record<WeatherKind, number>> = { rain: 1, mist: 2, canopy: 4 };
const WATCH_BIT = 128;

export {
  COVERING_OVERLAYS, FULL_BRIGHTNESS, FULL_COLORS, HEADER, HEADER_WORDS, INDOORS, PEDESTAL_OTHER_ITEM, PEDESTAL_STEP, PLACES, QUIET_BEDS, STORY_OVERLAYS, WATCH_BIT, WEATHER_BITS,
};

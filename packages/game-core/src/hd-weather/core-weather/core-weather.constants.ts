/* @layer bridge-wasm @kind constants */
import type { WeatherKind } from './core-weather.type';

const HEADER = { hidden: 0, overlay: 1, area: 2, stage: 3, clock: 4, brightness: 5, linkX: 6, linkY: 7, hasLamp: 8 } as const;
const HEADER_WORDS = 9;
const FULL_BRIGHTNESS = 15;
const COVERING_OVERLAYS: ReadonlySet<number> = new Set([0x93, 0x94, 0x97, 0x9d, 0x9e, 0x9f]);
const WEATHER_BITS: Readonly<Record<WeatherKind, number>> = { rain: 1, mist: 2, canopy: 4 };

export { COVERING_OVERLAYS, FULL_BRIGHTNESS, HEADER, HEADER_WORDS, WEATHER_BITS };

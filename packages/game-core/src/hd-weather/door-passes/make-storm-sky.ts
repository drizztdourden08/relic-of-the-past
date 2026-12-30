/* @layer bridge-wasm @kind logic */
import { STORM_SKY_FRAG } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { FLASH_COLOR, FLASH_FROM, FLASH_STRENGTH, STORM_THROUGH } from './door-passes.constants';
import { skyPassOf } from './sky-pass-of';

const makeStormSky = skyPassOf({
  frag: STORM_SKY_FRAG,
  isShown: ({ dark, flash }) => dark > 0 || flash.strength > 0,
  extrasOf: ({ dark }) => ({ floats: { u_dark: dark }, vectors: { u_through: STORM_THROUGH } }),
  flash: ({ time }) => {
    const { strength } = weatherNow.at(time).flash;
    return strength > 0 ? { ...FLASH_FROM, color: FLASH_COLOR, strength: strength * FLASH_STRENGTH } : null;
  },
});

export { makeStormSky };

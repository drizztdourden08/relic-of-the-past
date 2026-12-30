/* @layer bridge-wasm @kind logic */
import type { CarriedLamp } from '../weather-renderer';
import { LAMP_FLICKER, LINK_MIDDLE } from './live-weather.constants';
import type { LiveWeatherFrame } from './live-weather.type';

const carriedLamp = ({ core, view, time }: LiveWeatherFrame): CarriedLamp | null => {
  if (!core.hasLamp) return null;
  const { least, share, perMs } = LAMP_FLICKER;
  const flicker = least + share * Math.sin(time * perMs) * Math.sin(time * perMs * 0.37);
  return { x: core.link[0] - view.world[0] + LINK_MIDDLE.x, y: core.link[1] - view.world[1] + LINK_MIDDLE.y, strength: flicker };
};

export { carriedLamp };

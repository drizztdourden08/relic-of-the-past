/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { LAMP_FLICKER, LINK_MIDDLE } from './weather-renderer.constants';

const carriedLamp = ({ hasLamp, link, time, dark, mist, canopy }: WeatherState, world: readonly [x: number, y: number]): readonly [x: number, y: number, strength: number] => {
  const gloom = Math.max(dark, mist, canopy);
  if (!hasLamp || gloom <= 0) return [0, 0, 0];
  const { least, share, perMs } = LAMP_FLICKER;
  const flicker = least + share * Math.sin(time * perMs) * Math.sin(time * perMs * 0.37);
  return [link[0] - world[0] + LINK_MIDDLE.x, link[1] - world[1] + LINK_MIDDLE.y, flicker * gloom];
};

export { carriedLamp };

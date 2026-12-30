/* @layer bridge-wasm @kind logic */
import { CALM, phaseOf, swayOf } from '../../shadow-casting/flame-sway';
import type { Sway } from '../../shadow-casting/flame-sway';
import type { WeatherState } from '../weather-now';
import { LAMP_FLICKER, LINK_FLAME, LINK_MIDDLE } from './weather-renderer.constants';

const lanternSway = ({ flame, time }: WeatherState): Sway => {
  const { least, share, perMs } = LAMP_FLICKER;
  if (flame.amount <= 0) return { ...CALM, strength: least + share * Math.sin(time * perMs) * Math.sin(time * perMs * 0.37) };
  const sway = swayOf(phaseOf(LINK_FLAME), flame);
  return { ...sway, strength: least * sway.strength };
};

const carriedLamp = (state: WeatherState, world: readonly [x: number, y: number]): readonly [x: number, y: number, strength: number] => {
  const { hasLamp, link, dark, mist, canopy } = state, gloom = Math.max(dark, mist, canopy);
  if (!hasLamp || gloom <= 0) return [0, 0, 0];
  const { x, y, strength } = lanternSway(state);
  return [link[0] - world[0] + LINK_MIDDLE.x + x, link[1] - world[1] + LINK_MIDDLE.y + y, strength * gloom];
};

export { carriedLamp };

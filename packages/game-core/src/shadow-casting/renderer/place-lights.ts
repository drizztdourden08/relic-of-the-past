/* @layer bridge-wasm @kind logic */
import { CALM } from '../flame-sway';
import type { Sway } from '../flame-sway';
import { PLAN_CHANNELS } from '../height-scene';
import type { LightScene } from '../height-scene';
import { windowLevel } from '../windows';
import { colorOf } from './color-of';
import { LAMP_LIMIT } from './renderer.constants';
import type { FrameLight, PlacedLight } from './frame-light.type';
import type { ShownPlace } from './renderer.type';

const groundAt = ({ plan, width, height }: LightScene, x: number, y: number): number => {
  const col = Math.min(width - 1, Math.max(0, Math.round(x))), row = Math.min(height - 1, Math.max(0, Math.round(y)));
  return plan[(row * width + col) * PLAN_CHANNELS] ?? 0;
};

const placeLights = ({ scene, place }: ShownPlace, moving: readonly FrameLight[], hour: number, sways: readonly Sway[] = []): PlacedLight[] => [
  ...moving.map((light): PlacedLight => {
    const x = light.x + place.left, y = light.y + place.top;
    return { ...light, x, y, height: groundAt(scene, x, y) + light.height, isFixed: false, isWindow: false };
  }),
  ...scene.lamps.slice(0, LAMP_LIMIT).map(({ x, y, height, radius, strength, color, hours, isWindow = false }, at): PlacedLight => {
    const sway = sways[at] ?? CALM, [red = 0, green = 0, blue = 0] = colorOf(color, strength * sway.strength * (hours ? windowLevel(hours, hour) : 1));
    return {
      id: `fixed-${at}`, x: x + sway.x, y: y + sway.y, height, reach: radius * sway.reach, color: [red, green, blue], way: [0, 0], lean: 0, castsShadows: true, carrier: 0,
      isItself: false, isPlain: false, isFixed: true, isWindow,
    };
  }),
];

export { placeLights };

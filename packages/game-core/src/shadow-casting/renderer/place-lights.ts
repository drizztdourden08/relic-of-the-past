/* @layer bridge-wasm @kind logic */
import { windowLevel } from '../windows';
import { colorOf } from './color-of';
import { handPlace } from './hand-place';
import { lampGround } from './lamp-ground';
import { LAMP_LIMIT } from './renderer.constants';
import type { FrameLight, PlacedLight } from './frame-light.type';
import type { ShownPlace } from './renderer.type';

const placeLights = ({ scene, place }: ShownPlace, moving: readonly FrameLight[], hour: number): PlacedLight[] => [
  ...moving.map((light): PlacedLight => {
    const [x, y] = handPlace(scene, place.casts, { ...light, x: light.x + place.left, y: light.y + place.top });
    return { ...light, x, y, height: lampGround(scene, place.casts.find(({ number }) => number === light.carrier), x, y) + light.height, isFixed: false, isWindow: false };
  }),
  ...scene.lamps.slice(0, LAMP_LIMIT).map(({ x, y, height, radius, strength, color, hours, isWindow = false }, at): PlacedLight => {
    const [red = 0, green = 0, blue = 0] = colorOf(color, strength * (hours ? windowLevel(hours, hour) : 1));
    return {
      id: `fixed-${at}`, x, y, height, reach: radius, color: [red, green, blue], way: [0, 0], lean: 0, castsShadows: true, carrier: 0,
      isItself: false, isPlain: false, isFixed: true, isWindow,
    };
  }),
];

export { placeLights };

/* @layer bridge-wasm @kind logic */
import { colorOf } from './color-of';
import { handPlace } from './hand-place';
import { lampGround } from './lamp-ground';
import { lampLevel } from './lamp-level';
import { LAMP_LIMIT, LAMP_STEPS } from './renderer.constants';
import type { FrameLight, PlacedLight } from './frame-light.type';
import type { ShownPlace } from './renderer.type';

const placeLights = ({ scene, place }: ShownPlace, moving: readonly FrameLight[], hour: number): PlacedLight[] => [
  ...moving.map((light): PlacedLight => {
    const [x, y] = handPlace(scene, place.casts, { ...light, x: light.x + place.left, y: light.y + place.top });
    return { ...light, x, y, height: lampGround(scene, { x, y, isCovered: light.isCovered === true, body: place.casts.find(({ number }) => number === light.carrier) }) + light.height, isFixed: false, isWindow: false };
  }),
  ...scene.lamps.slice(0, LAMP_LIMIT).map(({ x, y, height, radius, strength, color, hours, isWindow = false, isDoor = false, top }, at): PlacedLight => {
    const level = Math.round(lampLevel({ hours, isWindow, isDoor }, hour) * LAMP_STEPS) / LAMP_STEPS;
    const [red, green, blue] = colorOf(color, strength * level);
    return {
      id: scene.pieces ? `fixed-${String(x + place.home[0])},${String(y + place.home[1])}` : `fixed-${at}`, x, y, height, reach: radius, top, color: [red, green, blue], way: [0, 0], lean: 0, castsShadows: true, carrier: 0,
      isItself: false, isPlain: false, isFixed: true, isWindow,
    };
  }),
];

export { placeLights };

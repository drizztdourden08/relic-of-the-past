/* @layer bridge-wasm @kind logic */
import { CALM } from '../flame-sway';
import type { Sway } from '../flame-sway';
import { colorOf } from './color-of';
import { handPlace } from './hand-place';
import { lampGround } from './lamp-ground';
import { lampLevel } from './lamp-level';
import { LAMP_LIMIT } from './renderer.constants';
import type { FrameLight, PlacedLight } from './frame-light.type';
import type { ShownPlace } from './renderer.type';

const placeLights = ({ scene, place }: ShownPlace, moving: readonly FrameLight[], hour: number, sways: readonly Sway[] = []): PlacedLight[] => [
  ...moving.map((light): PlacedLight => {
    const [x, y] = handPlace(scene, place.casts, { ...light, x: light.x + place.left, y: light.y + place.top });
    return { ...light, x, y, height: lampGround(scene, { x, y, isCovered: light.isCovered === true, body: place.casts.find(({ number }) => number === light.carrier) }) + light.height, isFixed: false, isWindow: false };
  }),
  ...scene.lamps.slice(0, LAMP_LIMIT).map(({ x, y, height, radius, strength, color, hours, isWindow = false, isDoor = false }, at): PlacedLight => {
    const sway = sways[at] ?? CALM, [red = 0, green = 0, blue = 0] = colorOf(color, strength * sway.strength * lampLevel({ hours, isWindow, isDoor }, hour));
    return {
      id: scene.pieces ? `fixed-${String(x + place.home[0])},${String(y + place.home[1])}` : `fixed-${at}`, x: x + sway.x, y: y + sway.y, height, reach: radius * sway.reach, color: [red, green, blue], way: [0, 0], lean: 0, castsShadows: true, carrier: 0,
      isItself: false, isPlain: false, isFixed: true, isWindow,
    };
  }),
];

export { placeLights };

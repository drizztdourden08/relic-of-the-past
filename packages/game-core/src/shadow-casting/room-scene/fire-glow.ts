/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import type { GlassPixel } from './room-scene.type';

const fireGlow = (fires: readonly RoomLight[], pixelsOf: (light: RoomLight) => readonly GlassPixel[], realFire: boolean): GlassPixel[] => fires.flatMap((light) =>
  (realFire && light.drawing.id === 'hearth' ? [] : pixelsOf(light)));

export { fireGlow };

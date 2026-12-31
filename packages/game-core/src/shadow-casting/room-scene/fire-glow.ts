/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { lightSwitches } from '../../light-switches';
import type { GlassPixel } from './room-scene.type';

const fireGlow = (fires: readonly RoomLight[], pixelsOf: (light: RoomLight) => readonly GlassPixel[]): GlassPixel[] => fires.flatMap((light) =>
  (lightSwitches.realFire && light.drawing.id === 'hearth' ? [] : pixelsOf(light)));

export { fireGlow };

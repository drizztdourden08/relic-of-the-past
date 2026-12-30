/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { SceneLamp } from './height-scene.type';

const sceneLamps = (objects: readonly FoundObject[], screen: ScreenShadowData): SceneLamp[] => [
  ...screen.lamps,
  ...objects.flatMap(({ object, x, y, isMirrored }) => object.lamps.map((lamp) => ({
    ...lamp, isWindow: object.parts.some(({ material }) => material === 'glow'), x: x + (isMirrored ? object.cols * TILE_PX - lamp.x : lamp.x), y: y + lamp.y,
  }))),
];

export { sceneLamps };

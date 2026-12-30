/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { SceneLamp } from './height-scene.type';

const sceneLamps = (objects: readonly FoundObject[], screen: ScreenShadowData): SceneLamp[] => {
  const ofBuildings = objects.flatMap(({ object, x, y, isMirrored }) => object.lamps.map((lamp): SceneLamp => ({
    ...lamp, isWindow: true, x: x + (isMirrored ? object.cols * TILE_PX - lamp.x : lamp.x), y: y + lamp.y,
  })));
  const byPlace = new Map(ofBuildings.map((lamp) => [`${String(lamp.x)},${String(lamp.y)}`, lamp]));
  return [...screen.lamps, ...byPlace.values()];
};

export { sceneLamps };

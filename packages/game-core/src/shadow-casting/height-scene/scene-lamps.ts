/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import { isFlameColor } from '../flame-sway';
import type { FoundObject } from '../object-finding';
import type { LightSpot } from '../windows';
import type { SceneLamp } from './height-scene.type';

const sceneLamps = (objects: readonly FoundObject[], screen: ScreenShadowData, spots: readonly LightSpot[]): SceneLamp[] => {
  const hoursOf = new Map(spots.map(({ key, habit, seed }) => [key, { habit, seed }]));
  const ofBuildings = objects.flatMap(({ key, object, x, y, isMirrored }) => object.lamps.map((lamp): SceneLamp => ({
    ...lamp, isWindow: true, hours: hoursOf.get(key), x: x + (isMirrored ? object.cols * TILE_PX - lamp.x : lamp.x), y: y + lamp.y,
  })));
  const byPlace = new Map(ofBuildings.map((lamp) => [`${String(lamp.x)},${String(lamp.y)}`, lamp]));
  const ofDoors = spots.flatMap(({ habit, seed, lamp }): SceneLamp[] => (lamp ? [{ ...lamp, height: 0, isWindow: true, isDoor: true, hours: { habit, seed } }] : []));
  return [...screen.lamps, ...byPlace.values(), ...ofDoors].map((lamp) => ({ ...lamp, isFire: isFlameColor(lamp.color) }));
};

export { sceneLamps };

/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { packLamps, sceneLamps } from '../height-scene';
import type { SceneLamp } from '../height-scene';
import type { FoundObject } from '../object-finding';
import { hasLightsIn, lightSpots, sceneWindows } from '../windows';
import type { DrawnPart, LightsBefore, LightsNow, PatchedLights, PatchPlan, TileBox } from './scene-patch.type';

const keyOf = ({ x, y, isDoor = false }: SceneLamp): string => `${String(x)} ${String(y)} ${String(isDoor)}`;

const lampKeys = (objects: readonly FoundObject[]): string => objects.filter(({ object }) => object.lamps.length > 0).map(({ key }) => key).join();

const placedIn = (lamps: readonly SceneLamp[], { draft, base }: DrawnPart, { left, top }: TileBox): SceneLamp[] => {
  const x = left * TILE_PX, y = top * TILE_PX;
  return packLamps(lamps.map((lamp) => ({ ...lamp, x: lamp.x - x, y: lamp.y - y, top: lamp.top === undefined ? undefined : lamp.top - y })), draft, base)
    .map((lamp) => ({ ...lamp, x: lamp.x + x, y: lamp.y + y, top: lamp.top === undefined ? undefined : lamp.top + y }));
};

const patchLights = (before: LightsBefore, { screen, area, objects }: LightsNow, part: DrawnPart, { inner, crop }: PatchPlan): PatchedLights => {
  const box = { x: inner.left * TILE_PX, y: inner.top * TILE_PX, width: (inner.right - inner.left) * TILE_PX, height: (inner.bottom - inner.top) * TILE_PX };
  if (!hasLightsIn(screen.screenId, box) && lampKeys(before.objects) === lampKeys(objects)) return { raw: before.lamps, lamps: before.scene.lamps, panes: before.scene.panes };
  const spots = lightSpots(screen.screenId, objects, area), raw = sceneLamps(objects, screen, spots);
  const known = new Map(before.lamps.map((lamp, at) => [keyOf(lamp), before.scene.lamps[at]]));
  const isInside = ({ x, y }: SceneLamp): boolean => x >= box.x && y >= box.y && x < box.x + box.width && y < box.y + box.height;
  const lamps = raw.flatMap((lamp): SceneLamp[] => {
    const kept = isInside(lamp) ? undefined : known.get(keyOf(lamp));
    return kept ? [{ ...kept, hours: lamp.hours }] : placedIn([lamp], part, crop);
  });
  return { raw, lamps, panes: sceneWindows(spots) };
};

export { patchLights };

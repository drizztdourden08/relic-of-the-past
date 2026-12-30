/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { ObjectWork } from './height-scene.type';
import { objectTint } from './object-tint';
import { partFeet } from './part-feet';
import { partPlace } from './part-place';
import { rasterPart } from './raster-part';

const drawMoreObjects = (work: ObjectWork, area: AreaPixels, count: number): boolean => {
  const { draft, objects, ground, done } = work;
  for (const found of objects.slice(done, done + count)) {
    const tint = objectTint(found, area);
    for (const part of found.object.parts) {
      const place = partPlace(found, part, area, { ground, tint });
      rasterPart(draft, place);
      partFeet(draft, place, found.object);
    }
  }
  work.done = done + count;
  return work.done >= objects.length;
};

export { drawMoreObjects };

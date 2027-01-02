/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { FoundObject } from '../../shadow-casting/object-finding';
import type { LandOrder } from '../land-builder.type';
import { landParts } from './land-parts';
import { rimLook } from './rim-look';
import { rimmedObjects } from './rimmed-objects';
import { rimmedPixels } from './rimmed-pixels';

const objectsWithRim = (order: LandOrder): readonly FoundObject[] => {
  const parts = landParts(order);
  if (!parts) return [];
  const { width, height } = parts[0].pixels;
  return rimmedObjects(order.project, parts, rimmedPixels(parts[0], rimLook(parts))).filter(({ object, x, y }) => x < width && y < height && x + object.cols * TILE_PX > 0 && y + object.rows * TILE_PX > 0);
};

export { objectsWithRim };

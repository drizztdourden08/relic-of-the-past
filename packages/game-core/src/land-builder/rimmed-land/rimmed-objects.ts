/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { screenObjects } from '../../shadow-casting/height-scene';
import { findObjects } from '../../shadow-casting/object-finding';
import type { FoundObject } from '../../shadow-casting/object-finding';
import { coveredTrees } from './covered-trees';
import { RIM_TILES } from './rimmed-land.constants';
import { trueObjects } from './true-objects';
import type { LandPart } from './rimmed-land.type';

const RIM_PX = RIM_TILES * TILE_PX;

const isWithin = ({ object, x, y }: FoundObject, { across, down, pixels }: LandPart): boolean =>
  x >= across * TILE_PX && y >= down * TILE_PX && x + object.cols * TILE_PX <= across * TILE_PX + pixels.width && y + object.rows * TILE_PX <= down * TILE_PX + pixels.height;

const isNear = ({ object, x, y }: FoundObject, { width, height }: AreaPixels): boolean =>
  x < width + RIM_PX && y < height + RIM_PX && x + object.cols * TILE_PX > -RIM_PX && y + object.rows * TILE_PX > -RIM_PX;

const footOf = ({ object, y }: FoundObject): number => y + object.rows * TILE_PX;

const rimmedObjects = (project: ShadowCastingProject, parts: readonly [LandPart, ...LandPart[]], rimmed: AreaPixels): readonly FoundObject[] => {
  const [own] = parts, whole: FoundObject[] = [], cut: FoundObject[] = [];
  for (const part of parts) {
    const { area, screen, pixels, across, down } = part;
    for (const found of screenObjects(project, screen, pixels)) {
      const moved = { ...found, key: area === own.area ? found.key : `${String(area)} ${found.key}`, x: found.x + across * TILE_PX, y: found.y + down * TILE_PX };
      if (isNear(moved, own.pixels)) (isWithin(moved, part) ? whole : cut).push(moved);
    }
  }
  const crossing = findObjects(project.objects, rimmed).map((found): FoundObject => ({ ...found, key: `over ${found.key}`, x: found.x - RIM_PX, y: found.y - RIM_PX })).filter((found) => !parts.some((part) => isWithin(found, part)));
  const known = trueObjects(whole, [...cut, ...crossing]);
  return [...trueObjects(known, coveredTrees(project.objects, rimmed, known))].sort((one, other) => footOf(one) - footOf(other));
};

export { rimmedObjects };

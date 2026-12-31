/* @layer bridge-wasm @kind logic */
import { readAreaPixels, TILE_PX } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import type { LandOrder } from '../land-builder.type';
import type { LandPart } from './rimmed-land.type';

const landParts = ({ area, project, tiles, beside = [] }: LandOrder): readonly [LandPart, ...LandPart[]] | null => {
  const [homeX, homeY] = areaHome(area), screen = project.screens[area];
  const parts = beside.flatMap((next): LandPart[] => {
    const [x, y] = areaHome(next.area), own = project.screens[next.area];
    return own ? [{ area: next.area, screen: own, pixels: readAreaPixels(next.tiles), across: (x - homeX) / TILE_PX, down: (y - homeY) / TILE_PX }] : [];
  });
  return screen ? [{ area, screen, pixels: readAreaPixels(tiles), across: 0, down: 0 }, ...parts] : null;
};

export { landParts };

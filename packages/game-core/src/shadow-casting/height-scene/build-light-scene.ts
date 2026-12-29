/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import { DEEP_WATER_ATTRIBUTE, TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { LightScene } from './height-scene.type';
import { FULL_MARK } from './height-scene.constants';
import { emptyDraft } from './empty-draft';
import { groundHeights } from './ground-heights';
import { packScene } from './pack-scene';
import { partPlace } from './part-place';
import { rasterPart } from './raster-part';
import { sceneLamps } from './scene-lamps';
import { screenObjects } from './screen-objects';

const buildLightScene = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): LightScene => {
  const draft = emptyDraft(area.width, area.height, groundHeights(area, screen.levels, project.waterLevel));
  for (let cell = 0; cell < draft.water.length; cell += 1) {
    const tile = Math.floor(Math.floor(cell / area.width) / TILE_PX) * area.cols + Math.floor((cell % area.width) / TILE_PX);
    if (area.attributes[tile] === DEEP_WATER_ATTRIBUTE) draft.water[cell] = FULL_MARK;
  }
  const objects = screenObjects(project, screen, area);
  const ground = new Set(project.ground);
  for (const found of objects) {
    for (const part of found.object.parts) rasterPart(draft, partPlace(found, part, area, ground));
  }
  return packScene(draft, sceneLamps(objects, screen));
};

export { buildLightScene };

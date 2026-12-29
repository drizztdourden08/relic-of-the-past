/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { LightScene } from './height-scene.type';
import { emptyDraft } from './empty-draft';
import { groundBase } from './ground-base';
import { markWater } from './mark-water';
import { packScene } from './pack-scene';
import { partPlace } from './part-place';
import { rasterPart } from './raster-part';
import { sceneLamps } from './scene-lamps';
import { screenObjects } from './screen-objects';

const buildLightScene = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): LightScene => {
  const base = groundBase(area, screen.levels, project.waterLevel);
  const draft = emptyDraft(area.width, area.height);
  markWater(draft, area);
  const objects = screenObjects(project, screen, area);
  const ground = new Set(project.ground);
  for (const found of objects) {
    for (const part of found.object.parts) rasterPart(draft, partPlace(found, part, area, ground));
  }
  return packScene(draft, base, sceneLamps(objects, screen));
};

export { buildLightScene };

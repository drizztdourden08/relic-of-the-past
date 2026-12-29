/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { emptyDraft } from './empty-draft';
import type { DrawnObjects } from './height-scene.type';
import { markSky } from './mark-sky';
import { markWater } from './mark-water';
import { partPlace } from './part-place';
import { rasterPart } from './raster-part';
import { sceneLamps } from './scene-lamps';
import { screenObjects } from './screen-objects';

const drawObjects = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): DrawnObjects => {
  const draft = emptyDraft(area.width, area.height);
  markWater(draft, area);
  markSky(draft, screen.levels, project.skyColors, area);
  const objects = screenObjects(project, screen, area);
  const ground = new Set(project.ground);
  for (const found of objects) {
    for (const part of found.object.parts) rasterPart(draft, partPlace(found, part, area, ground));
  }
  return { draft, lamps: sceneLamps(objects, screen) };
};

export { drawObjects };

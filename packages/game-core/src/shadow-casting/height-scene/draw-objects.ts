/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { placedWindows } from '../windows';
import { drawMoreObjects } from './draw-more-objects';
import type { DrawnObjects } from './height-scene.type';
import { sceneLamps } from './scene-lamps';
import { startObjects } from './start-objects';

const drawObjects = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): DrawnObjects => {
  const work = startObjects(project, screen, area);
  drawMoreObjects(work, area, work.objects.length);
  const placed = placedWindows(screen.screenId, work.objects);
  return { draft: work.draft, lamps: sceneLamps(work.objects, screen, placed), placed };
};

export { drawObjects };

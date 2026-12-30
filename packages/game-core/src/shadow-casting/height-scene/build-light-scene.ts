/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { areaColors } from '../area-tiles';
import { sceneWindows } from '../windows';
import { cleanEdges } from './clean-edges';
import { screenGround } from './screen-ground';
import { drawObjects } from './draw-objects';
import { groundBase } from './ground-base';
import type { LightScene } from './height-scene.type';
import { packScene } from './pack-scene';

const buildLightScene = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): LightScene => {
  const { draft, lamps, placed } = drawObjects(project, screen, area);
  cleanEdges(draft, area, screenGround(project, screen));
  return { ...packScene(draft, groundBase(area, screen, project), lamps), land: areaColors(area, area.palette), windows: sceneWindows(placed, area) };
};

export { buildLightScene };

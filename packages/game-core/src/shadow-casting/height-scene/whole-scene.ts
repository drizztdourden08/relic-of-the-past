/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { LightScene } from './height-scene.type';
import { sceneInSteps } from './scene-in-steps';

const wholeScene = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): LightScene => {
  const next = sceneInSteps(project, screen, area);
  let scene = next();
  while (!scene) scene = next();
  return scene;
};

export { wholeScene };

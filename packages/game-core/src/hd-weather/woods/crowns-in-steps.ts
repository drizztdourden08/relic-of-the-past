/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { sceneInSteps } from '../../shadow-casting/height-scene';
import { crownsOf } from './crowns-of';
import type { Crowns, InSteps } from './woods.type';

const crownsInSteps = (project: ShadowCastingProject, tiles: AreaTiles, area: number): InSteps<Crowns> | null => {
  const screen = project.screens[area];
  if (!screen) return null;
  const next = sceneInSteps(project, screen, readAreaPixels(tiles));
  return () => {
    const scene = next();
    return scene && crownsOf(scene, area);
  };
};

export { crownsInSteps };

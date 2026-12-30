/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { sceneInSteps } from '../height-scene';
import type { ComingPlace } from './live-scene.type';

const comingPlace = (project: ShadowCastingProject, area: number, tiles: AreaTiles): ComingPlace | null => {
  const screen = project.screens[area];
  return screen ? { area, project, words: tiles.words.slice(), scene: null, next: sceneInSteps(project, screen, readAreaPixels(tiles)) } : null;
};

export { comingPlace };

/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { cleanEdges } from './clean-edges';
import { drawObjects } from './draw-objects';
import { groundBase } from './ground-base';
import type { DrawnObjects, GroundBase, LightScene } from './height-scene.type';
import { packScene } from './pack-scene';

const sceneInSteps = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): (() => LightScene | null) => {
  const made: { base: GroundBase | null; drawn: DrawnObjects | null; isClean: boolean } = { base: null, drawn: null, isClean: false };
  const goOn = (): void => {
    if (made.drawn) {
      cleanEdges(made.drawn.draft, area, project);
      made.isClean = true;
    } else if (made.base) made.drawn = drawObjects(project, screen, area);
    else made.base = groundBase(area, screen.levels, project.waterLevel);
  };
  return () => {
    if (made.base && made.drawn && made.isClean) return packScene(made.drawn.draft, made.base, made.drawn.lamps);
    goOn();
    return null;
  };
};

export { sceneInSteps };

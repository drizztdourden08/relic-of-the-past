/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import { areaColors } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { lightSpots, sceneWindows } from '../windows';
import { cleanEdges } from './clean-edges';
import { cliffSteps } from './cliff-steps';
import { drawMoreObjects } from './draw-more-objects';
import { flatDecks } from './flat-decks';
import { groundHeights } from './ground-heights';
import { groundMemory } from './ground-memory';
import { OBJECTS_A_STEP } from './height-scene.constants';
import type { BaseStep, GroundBase, LightScene, ObjectWork, SceneStep } from './height-scene.type';
import { layStairs } from './lay-stairs';
import { packScene } from './pack-scene';
import { sceneLamps } from './scene-lamps';
import { sceneMemory } from './scene-memory';
import { startObjects } from './start-objects';
import { tileLevels } from './tile-levels';
import { withSlopes } from './with-slopes';

const sceneInSteps = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): (() => LightScene | null) => {
  const edges = (work: ObjectWork, base: GroundBase): SceneStep => () => {
    cleanEdges(work.draft, area, work.ground);
    return () => {
      const land = areaColors(area, area.palette), spots = lightSpots(screen.screenId, work.objects, area);
      return () => {
        const panes = sceneWindows(spots);
        return () => {
          const lamps = sceneLamps(work.objects, screen, spots), scene = { ...packScene(work.draft, base, lamps), land, panes };
          sceneMemory.set(scene, { objects: work.objects, base, lamps });
          return scene;
        };
      };
    };
  };
  const objects = (work: ObjectWork, base: GroundBase): SceneStep => () =>
    drawMoreObjects(work, area, OBJECTS_A_STEP) ? edges(work, base) : objects(work, base);
  const begin = (base: GroundBase): SceneStep => () => objects(startObjects(project, screen, area), base);
  const cliffs = (step: BaseStep): SceneStep => () => {
    const made = step();
    return typeof made === 'function' ? cliffs(made) : begin(groundMemory.keep(screen.levels, layStairs(flatDecks(made, screen.bridges ?? [], area), screen.stairs ?? [], area)));
  };
  const ground: SceneStep = () => {
    const tiles = tileLevels(area, screen, project.waterLevel), known = groundMemory.find(screen.levels, tiles);
    if (known) return begin(known);
    const heights = groundHeights(area, tiles);
    return () => {
      const base = withSlopes(area, tiles, heights);
      return cliffs(cliffSteps(area, base, new Set(project.ground)));
    };
  };

  let step = ground;
  return () => {
    const made = step();
    if (typeof made !== 'function') return made;
    step = made;
    return null;
  };
};

export { sceneInSteps };

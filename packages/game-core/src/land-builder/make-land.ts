/* @layer bridge-wasm @kind logic */
import { readAreaPixels } from '../shadow-casting/area-tiles';
import { sceneMemory, wholeScene } from '../shadow-casting/height-scene';
import { aboveWater } from './above-water';
import type { BuiltLand, LandOrder } from './land-builder.type';

const makeLand = ({ area, project, tiles }: LandOrder): BuiltLand | null => {
  const screen = project.screens[area];
  if (!screen) return null;
  const scene = wholeScene(project, screen, readAreaPixels(tiles)), from = sceneMemory.get(scene);
  return from ? { scene, from, aboveWater: aboveWater(scene, project.waterLevel) } : null;
};

export { makeLand };

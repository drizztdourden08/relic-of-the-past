/* @layer bridge-wasm @kind logic */
import { readAreaPixels } from '../shadow-casting/area-tiles';
import { sceneMemory, wholeScene } from '../shadow-casting/height-scene';
import { aboveWater } from './above-water';
import { makeRimmedLand } from './rimmed-land';
import type { BuiltLand, LandOrder } from './land-builder.type';

const madeWithRim = (order: LandOrder): BuiltLand | null => {
  const made = makeRimmedLand(order), from = made && sceneMemory.get(made.scene);
  return from ? { scene: made.scene, from, aboveWater: aboveWater(made.scene, made.pixels) } : null;
};

const makeLand = (order: LandOrder): BuiltLand | null => {
  if (order.beside) return madeWithRim(order);
  const { area, project, tiles } = order;
  const screen = project.screens[area];
  if (!screen) return null;
  const pixels = readAreaPixels(tiles), scene = wholeScene(project, screen, pixels), from = sceneMemory.get(scene);
  return from ? { scene, from, aboveWater: aboveWater(scene, pixels) } : null;
};

export { makeLand };

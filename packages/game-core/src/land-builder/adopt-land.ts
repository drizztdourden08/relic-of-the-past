/* @layer bridge-wasm @kind logic */
import { groundMemory, sceneMemory } from '../shadow-casting/height-scene';
import type { BuiltLand, LandOrder } from './land-builder.type';

const adoptLand = ({ area, project }: LandOrder, built: BuiltLand): BuiltLand => {
  const screen = project.screens[area];
  if (screen && !built.from.isRimmed) groundMemory.keep(screen.levels, built.from.base);
  sceneMemory.set(built.scene, built.from);
  return built;
};

export { adoptLand };

/* @layer bridge-wasm @kind constants */
import type { FLUID_WORLD_MASTER, FLUID_WORLD_PARTS, GameSettings } from '@rotp/features';

const FLUID_WORLD_DEFAULTS: Pick<GameSettings, typeof FLUID_WORLD_MASTER | (typeof FLUID_WORLD_PARTS)[number]> = {
  fluidWorld: false,
  fluidLand: true,
  fluidDoors: true,
  fluidRooms: true,
  fluidStairs: true,
  fluidBird: true,
  fluidPlaces: true,
};

export { FLUID_WORLD_DEFAULTS };

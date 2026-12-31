/* @layer bridge-wasm @kind constants */
import type { FLUID_WORLD_PARTS } from '@rotp/features';

const FLUID_WORLD_BITS: Record<(typeof FLUID_WORLD_PARTS)[number], number> = {
  fluidLand: 1,
  fluidDoors: 2,
  fluidRooms: 4,
  fluidStairs: 8,
  fluidBird: 16,
  fluidPlaces: 32,
};

export { FLUID_WORLD_BITS };

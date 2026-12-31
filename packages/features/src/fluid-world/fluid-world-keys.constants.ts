/* @layer shared @kind constants */
import type { FluidWorldSettings } from '../settings/fluid-world-settings.type';

const FLUID_WORLD_MASTER = 'fluidWorld' satisfies keyof FluidWorldSettings;

const FLUID_WORLD_PARTS = [
  'fluidLand',
  'fluidDoors',
  'fluidRooms',
  'fluidStairs',
  'fluidBird',
  'fluidPlaces',
] as const satisfies readonly (keyof FluidWorldSettings)[];

export { FLUID_WORLD_MASTER, FLUID_WORLD_PARTS };

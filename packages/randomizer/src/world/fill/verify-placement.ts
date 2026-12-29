/* @layer shared-game @kind logic */
import { sweepPlacementSpheres as sweepWorldSpheres } from '@drizztdourden08/brock-randomizer/world';
import { shownSpheresOf } from './shown-spheres-of';
import type { World } from '../world.type';
import type { PlacementSweep } from './fill.type';

const sweepPlacementSpheres = (world: World): PlacementSweep => {
  const sweep = sweepWorldSpheres(world);
  return { ...sweep, spheres: shownSpheresOf(sweep.spheres) };
};

export { sweepPlacementSpheres };

/* @layer shared-game @kind logic */
import { isStartSpot } from '../start-of-game';
import type { PlacementSphere } from './fill.type';

const shownSpheresOf = (spheres: readonly PlacementSphere[]): PlacementSphere[] =>
  spheres.map((sphere) => ({ ...sphere, locations: sphere.locations.filter((key) => !isStartSpot(key)) }));

export { shownSpheresOf };

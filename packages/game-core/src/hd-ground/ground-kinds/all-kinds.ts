/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { NO_PARTS } from '../ground-surfaces/ground-surfaces.constants';
import type { GroundKinds } from './ground-kinds.type';
import { kindsInSteps } from './kinds-in-steps';

const allKinds = (tiles: AreaTiles): GroundKinds => {
  const next = kindsInSteps(tiles, NO_PARTS);
  let kinds = next();
  while (!kinds) kinds = next();
  return kinds;
};

export { allKinds };

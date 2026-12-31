/* @layer shared-game @kind logic */
import { createCollectionState as createState } from '@drizztdourden08/brock-randomizer/world';
import type { RotpKeys } from '../rotp-keys.type';
import type { World } from '../world.type';
import type { CollectionState } from '../collection-state.type';

const createCollectionState = (world: World, from?: CollectionState): CollectionState =>
  createState<RotpKeys>(world, from) as CollectionState;

export { createCollectionState };

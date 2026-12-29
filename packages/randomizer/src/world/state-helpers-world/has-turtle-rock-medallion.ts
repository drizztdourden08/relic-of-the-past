/* @layer shared-game @kind logic */
import type { CollectionState } from '../collection-state.type';

const hasTurtleRockMedallion = (state: CollectionState): boolean => {
  const asked = state.world.options.medallions.turtleRock;
  return asked !== 'open' && state.has(asked);
};

export { hasTurtleRockMedallion };

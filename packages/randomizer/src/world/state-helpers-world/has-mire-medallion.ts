/* @layer shared-game @kind logic */
import type { CollectionState } from '../collection-state.type';

const hasMireMedallion = (state: CollectionState): boolean => {
  const asked = state.world.options.medallions.mire;
  return asked !== 'open' && state.has(asked);
};

export { hasMireMedallion };

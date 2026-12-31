/* @layer shared-game @kind logic */
import { ITEM } from '../item-ids';
import { canLiftRocks } from './can-lift-rocks';
import type { CollectionState } from '../collection-state.type';

const canClearSmallRocks = (state: CollectionState): boolean =>
  canLiftRocks(state) || (state.world.options.gba?.hammerRocks === true && state.has(ITEM.hammer));

export { canClearSmallRocks };

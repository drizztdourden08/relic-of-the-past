/* @layer shared-game @kind logic */
import { ITEM } from '../../item-ids';
import { balanceFiller } from '../balance-filler';
import type { ItemKey } from '../../item-ids';
import type { World } from '../../world.type';
import type { FillerPicker } from '../pool.type';

const addGoalPieces = (pool: ItemKey[], { options: { goalPieces } }: World, pickFiller: FillerPicker | undefined): void => {
  if (goalPieces === undefined) return;
  balanceFiller(pool, goalPieces.hidden, pickFiller);
  pool.push(...Array<ItemKey>(goalPieces.hidden).fill(ITEM.triforcePiece));
};

export { addGoalPieces };

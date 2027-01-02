/* @layer shared-game @kind logic */
import { LOSABLE_ITEMS } from '../holdable-items.constants';
import { pickDemandItem } from './pick-demand-item';
import type { Rng } from '../../../rng';
import type { ItemKey } from '../../item-ids';

const pickKeptItem = (candidates: readonly ItemKey[], position: number, rng: Rng, used: ReadonlySet<ItemKey>): ItemKey => {
  const drawn = pickDemandItem(candidates, position, rng, used);
  const kept = candidates.filter((item) => !LOSABLE_ITEMS.has(item));
  return LOSABLE_ITEMS.has(drawn) && kept.length > 0 ? pickDemandItem(kept, position, rng, used) : drawn;
};

export { pickKeptItem };

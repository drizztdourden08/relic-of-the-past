/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import { LADDER_NAMES, LADDER_OF } from './kept-items.constants';
import type { ItemLadder, KeptHoldings, OwedItems } from './kept-items.type';

const rungOf = ({ rungs }: ItemLadder, item: ItemKey): number => rungs.findIndex((names) => names.includes(item)) + 1;

const rungOwed = (ladder: ItemLadder, items: readonly ItemKey[]): number => Math.min(ladder.rungs.length, Math.max(
  items.filter((item) => ladder.progressive.includes(item)).length,
  ...items.map((item) => rungOf(ladder, item)),
));

const missingOfLadder = (ladder: ItemLadder, { opened, others }: OwedItems, held: number): ItemKey[] => {
  const short = rungOwed(ladder, [...others, ...opened]) - held;
  if (short <= 0) return [];
  const steps = opened.filter((item) => ladder.progressive.includes(item));
  if (steps.length > 0) return steps.slice(0, short);
  const [best] = opened.filter((item) => rungOf(ladder, item) > held).sort((left, right) => rungOf(ladder, right) - rungOf(ladder, left));
  return best === undefined ? [] : [best];
};

const missingRungs = (owed: OwedItems, { rungs, isSwordAway }: KeptHoldings): ItemKey[] => LADDER_NAMES
  .filter((name) => name !== 'sword' || !isSwordAway)
  .flatMap((name) => missingOfLadder(LADDER_OF[name], owed, rungs[name]));

export { missingRungs };

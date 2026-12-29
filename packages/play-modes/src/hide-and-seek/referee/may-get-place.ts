/* @layer package @kind logic */
import type { PlaceAsk } from './may-get-place.type';

const mayGetPlace = ({ game: { round, rules }, me, other, isSamePlace }: PlaceAsk): boolean => {
  if (round.kind === 'waiting' || round.kind === 'over') return true;
  if (round.kind === 'hiding') return me !== round.hider;
  if (me === round.hider) return isSamePlace || round.found.some(({ player }) => player === other);
  return other === round.hider || rules.seekersSeeEachOther;
};

export { mayGetPlace };

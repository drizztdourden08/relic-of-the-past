/* @layer package @kind logic */
import type { HideRules, HiderMoves } from '../rules/hide-rules.type';
import { STILL_PX } from './found.constants';
import type { Spot } from './place.type';
import { samePlace } from './same-place';

const MOVES: Readonly<Record<HiderMoves, (hid: Spot, now: Spot) => boolean>> = {
  still: (hid, now) => samePlace(hid.place, now.place) && Math.max(Math.abs(hid.x - now.x), Math.abs(hid.y - now.y)) <= STILL_PX,
  screen: (hid, now) => samePlace(hid.place, now.place),
  free: () => true,
};

const mayHiderBeAt = ({ hiderMoves }: Pick<HideRules, 'hiderMoves'>, hid: Spot, now: Spot): boolean => MOVES[hiderMoves](hid, now);

export { mayHiderBeAt };

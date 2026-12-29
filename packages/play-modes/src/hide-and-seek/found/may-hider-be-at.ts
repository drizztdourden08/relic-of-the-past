/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import { ALLOWED_MOVES } from './hider-moves.constants';
import type { Spot } from './place.type';

const mayHiderBeAt = ({ hiderMoves }: Pick<HideRules, 'hiderMoves'>, hid: Spot, now: Spot): boolean => ALLOWED_MOVES[hiderMoves](hid, now);

export { mayHiderBeAt };

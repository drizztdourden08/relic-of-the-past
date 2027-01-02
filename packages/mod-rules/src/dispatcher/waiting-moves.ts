/* @layer packages @kind logic */
import type { RuleHook, RuleMove } from '../box/rules-box.type';
import { WAITS } from '../core/mod-moves.constants';
import { HOOKS_THAT_WAIT } from './waiting-moves.constants';

const waitingMoves = (hook: RuleHook, moves: readonly RuleMove[]): readonly RuleMove[] =>
  (HOOKS_THAT_WAIT.has(hook) ? moves.map(([kind, a, b, c]): RuleMove => [kind | WAITS, a, b, c]) : moves);

export { waitingMoves };

/* @layer packages @kind logic */
import { FIRST_MOVE, MOVE_WORDS, SLOT } from './exchange.constants';
import type { RuleMove } from './rules-box.type';

const movesIn = (exchange: Int32Array): RuleMove[] =>
  Array.from({ length: exchange[SLOT.moves] ?? 0 }, (_, index): RuleMove => {
    const [kind = 0, a = 0, b = 0, c = 0] = exchange.subarray(FIRST_MOVE + index * MOVE_WORDS, FIRST_MOVE + (index + 1) * MOVE_WORDS);
    return [kind, a, b, c];
  });

export { movesIn };

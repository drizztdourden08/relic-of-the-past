/* @layer shared-game @kind constants */
import type { MatchReason } from './convert.type';

const EVERYDAY_WORD_KEYS: ReadonlySet<string> = new Set([
  'bow', 'hammer', 'lamp', 'shovel', 'map', 'compass', 'bottle', 'bee', 'cape', 'blind', 'crystal',
]);

const MAX_SUFFIX_LETTERS = 3;

const INFLECTED_FORM_PREFIX = 'x-';

const SURE_RANK = 0;

const MATCH_RANK: Record<MatchReason, number> = {
  'shared-word': 1,
  'split-by-break': 2,
  inflected: 3,
  case: 4,
  'inside-word': 5,
};

export { EVERYDAY_WORD_KEYS, INFLECTED_FORM_PREFIX, MATCH_RANK, MAX_SUFFIX_LETTERS, SURE_RANK };

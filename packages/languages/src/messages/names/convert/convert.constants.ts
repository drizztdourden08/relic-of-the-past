/* @layer shared-game @kind constants */
import type { NameCategory } from '../../variables/types';
import type { MatchReason } from './convert.type';

const EVERYDAY_WORD_KEYS: ReadonlySet<string> = new Set([
  'bow', 'hammer', 'lamp', 'shovel', 'map', 'compass', 'bottle', 'bee', 'cape', 'blind', 'crystal', 'old-man',
]);

const PROPER_NAME_CATEGORIES: ReadonlySet<NameCategory> = new Set(['character', 'place']);

const SURE_RANK = 0;

const MATCH_RANK: Record<MatchReason, number> = {
  'shared-word': 1,
  'split-by-break': 2,
  inflected: 3,
  case: 4,
};

const WORD_GAP = /\s+/;

export { EVERYDAY_WORD_KEYS, MATCH_RANK, PROPER_NAME_CATEGORIES, SURE_RANK, WORD_GAP };

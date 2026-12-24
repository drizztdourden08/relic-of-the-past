/* @layer shared-game @kind types */
import type { SearchPhrase } from './convert.type';
import type { WordHabits } from './words';

type SpellingInput = {
  run: string;
  at: number;
  phrase: SearchPhrase;
};

type ClassifyInput = SpellingInput & {
  habits: WordHabits;
  shared: boolean;
  ending: string;
};

export type { ClassifyInput, SpellingInput };

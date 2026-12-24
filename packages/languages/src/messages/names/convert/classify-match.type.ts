/* @layer shared-game @kind types */
import type { SearchPhrase } from './convert.type';
import type { WordHabits } from './words';

type ClassifyInput = {
  run: string;
  at: number;
  phrase: SearchPhrase;
  habits: WordHabits;
  shared: boolean;
  ending: string;
};

export type { ClassifyInput };

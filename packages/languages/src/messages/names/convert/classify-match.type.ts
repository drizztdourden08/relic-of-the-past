/* @layer shared-game @kind types */
import type { SearchPhrase } from './convert.type';

type ClassifyInput = {
  run: string;
  at: number;
  phrase: SearchPhrase;
  shared: boolean;
  inflected: boolean;
};

export type { ClassifyInput };

/* @layer shared-together @kind logic */
import { mergeOf } from './merge-of';
import { RULES } from './progress.constants';
import type { Merge, ShareChoices } from './progress.type';

const sharedPlaces = (choices: ShareChoices): readonly { at: number; merge: Merge }[] =>
  RULES.flatMap(({ first, last }) => Array.from({ length: last - first + 1 }, (_, i) => first + i))
    .map((at) => ({ at, merge: mergeOf(at, choices) }));

export { sharedPlaces };

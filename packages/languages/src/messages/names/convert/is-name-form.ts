/* @layer shared-game @kind logic */
import type { SpellingInput } from './classify-match.type';
import { isKnownSpelling } from './is-known-spelling';
import type { WordHabits } from './words';

const isNameForm = (input: SpellingInput, { lowerCaseNames }: WordHabits): boolean => {
  const { run, at, phrase } = input;
  if (lowerCaseNames === 'any') return true;
  const first = run.charAt(at + phrase.nameAt);
  if (first === first.toUpperCase() || isKnownSpelling(input)) return true;
  return lowerCaseNames === 'things' && !phrase.properName;
};

export { isNameForm };

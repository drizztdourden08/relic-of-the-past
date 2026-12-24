/* @layer shared-game @kind logic */
import type { ClassifyInput } from './classify-match.type';
import { SENTENCE_START } from './words';

const readsAsName = ({ run, at, phrase, habits }: ClassifyInput): boolean => {
  if (!habits.capitalMarksName) return false;
  const nameAt = at + phrase.nameAt;
  const first = run.charAt(nameAt);
  return first !== first.toLowerCase() && !SENTENCE_START.test(run.slice(0, nameAt));
};

export { readsAsName };

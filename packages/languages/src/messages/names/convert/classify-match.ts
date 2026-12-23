/* @layer shared-game @kind logic */
import type { ClassifyInput } from './classify-match.type';
import type { MatchReason, MatchVerdict } from './convert.type';
import { readsAsName } from './reads-as-name';

const check = (reason: MatchReason): MatchVerdict => ({ confidence: 'check', reason });

const isKnownSpelling = ({ run, at, phrase }: ClassifyInput): boolean => {
  const found = run.slice(at, at + phrase.text.length);
  return found === phrase.text || phrase.severalWords || phrase.spellings.has(found.slice(phrase.nameAt));
};

const classifyMatch = (input: ClassifyInput): MatchVerdict => {
  if (input.shared) return check('shared-word');
  if (input.phrase.everydayWord && !readsAsName(input)) return check('shared-word');
  if (!isKnownSpelling(input)) return check('case');
  if (input.ending !== '' && !input.habits.endingIsSure) return check('inflected');
  return { confidence: 'sure' };
};

export { classifyMatch };

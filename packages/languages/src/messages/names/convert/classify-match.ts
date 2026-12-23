/* @layer shared-game @kind logic */
import type { ClassifyInput } from './classify-match.type';
import type { MatchReason, MatchVerdict } from './convert.type';
import { endsWord } from './ends-word';
import { startsWord } from './starts-word';

const check = (reason: MatchReason): MatchVerdict => ({ confidence: 'check', reason });

const classifyMatch = ({ run, at, phrase, shared, inflected }: ClassifyInput): MatchVerdict => {
  const end = at + phrase.text.length;
  if (inflected) return check('inflected');
  if (!startsWord(run, at) || !endsWord(run, end)) return check('inside-word');
  if (run.slice(at, end) !== phrase.text) return check('case');
  if (phrase.everydayWord || shared) return check('shared-word');
  return { confidence: 'sure' };
};

export { classifyMatch };
export type { ClassifyInput };

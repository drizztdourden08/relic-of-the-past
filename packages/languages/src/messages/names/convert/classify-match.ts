/* @layer shared-game @kind logic */
import type { MatchReason, MatchVerdict, SearchPhrase } from './convert.type';
import { endsWord, startsWord } from './word-edges';

type ClassifyInput = {
  run: string;
  at: number;
  phrase: SearchPhrase;
  shared: boolean;
  inflected: boolean;
};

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

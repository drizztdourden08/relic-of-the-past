/* @layer shared-game @kind logic */
import { endsWord } from './ends-word';
import { startsWord } from './starts-word';
import { suffixAfter } from './suffix-after';

const foundAt = (run: string, at: number, phrase: string): { found: string; inflection: string | null } => {
  const end = at + phrase.length;
  const suffix = startsWord(run, at) && !endsWord(run, end) ? suffixAfter(run, end) : null;
  const found = run.slice(at, end + (suffix?.length ?? 0));
  const exact = run.slice(at, end) === phrase;
  return { found, inflection: exact ? suffix : null };
};

export { foundAt };

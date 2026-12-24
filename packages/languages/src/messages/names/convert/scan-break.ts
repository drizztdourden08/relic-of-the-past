/* @layer shared-game @kind logic */
import type { NameMatch, NameSearch, SearchPhrase } from './convert.type';
import type { BreakSite, PhraseSplit } from './scan-break.type';
import { splitsOf } from './splits-of';
import { endsWord, startsWord } from './words';
import type { WordHabits } from './words';

const splitAcross = ({ before, after }: BreakSite, phrase: SearchPhrase, habits: WordHabits): PhraseSplit | null => {
  const line = before.trimEnd();
  return splitsOf(phrase.text).find(({ head, tail }) => (
    line.endsWith(head) && after.startsWith(tail)
      && startsWord(line, line.length - head.length, habits) && endsWord(after, tail.length, habits)
  )) ?? null;
};

const splitMatch = (site: BreakSite, phrase: SearchPhrase, { head, tail }: PhraseSplit): NameMatch => {
  const { entryId, tokenIndex, before, breakId, afterIndex } = site;
  const at = before.trimEnd().length - head.length;
  return {
    id: `${entryId}:${tokenIndex}:${at}:${phrase.key}`,
    entryId,
    tokenIndex,
    at,
    text: phrase.text,
    key: phrase.key,
    form: phrase.form,
    broken: { breakId, head: before.slice(at), tail, afterIndex },
    ...(phrase.everydayWord ? { confidence: 'check', reason: 'split-by-break' } : { confidence: 'sure' }),
  };
};

const scanBreak = (site: BreakSite, { phrases, habits }: NameSearch): NameMatch | null => {
  for (const phrase of phrases) {
    const split = splitAcross(site, phrase, habits);
    if (split) return splitMatch(site, phrase, split);
  }
  return null;
};

export { scanBreak };

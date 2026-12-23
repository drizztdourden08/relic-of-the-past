/* @layer shared-game @kind logic */
import type { NameSearch, SearchPhrase } from './convert.type';
import type { BreakSite, NameSplit, PhraseSplit } from './scan-break.type';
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

const splitMatch = (site: BreakSite, phrase: SearchPhrase, { head, tail }: PhraseSplit): NameSplit => {
  const { entryId, tokenIndex, before, token: { row } } = site;
  const at = before.trimEnd().length - head.length;
  return {
    tailLength: tail.length,
    match: {
      id: `${entryId}:${tokenIndex}:${at}:${phrase.key}`,
      entryId,
      tokenIndex,
      at,
      text: phrase.text,
      key: phrase.key,
      form: phrase.form,
      broken: { row, text: `${before.slice(at)}[${row}]${tail}` },
      ...(phrase.everydayWord ? { confidence: 'check', reason: 'split-by-break' } : { confidence: 'sure' }),
    },
  };
};

const scanBreak = (site: BreakSite, { phrases, habits }: NameSearch): NameSplit | null => {
  for (const phrase of phrases) {
    const split = splitAcross(site, phrase, habits);
    if (split) return splitMatch(site, phrase, split);
  }
  return null;
};

export { scanBreak };

/* @layer renderer-components @kind logic */
import { LANGUAGE_NAMES, languageFamily, languageOfCode, packLanguageOf } from '@rotp/languages';
import type { LanguageSetSummary, NamePack, PackLanguage } from '@rotp/languages';

const takenKeys = ({ languages }: NamePack): Set<string> => new Set(languages.map(({ key }) => key));

const knownChoices = (pack: NamePack): PackLanguage[] => {
  const taken = takenKeys(pack);
  return [...LANGUAGE_NAMES.keys()].filter((code) => !taken.has(code)).map((code) => languageOfCode(code));
};

const ownChoices = (pack: NamePack, sets: LanguageSetSummary[]): PackLanguage[] => {
  const taken = takenKeys(pack);
  return sets.flatMap((set) => {
    if (set.origin === 'rom' || taken.has(set.id)) return [];
    const shared = [set.base, languageFamily(set.base) ?? set.base];
    return packLanguageOf(set, new Set([...taken, ...shared])) ?? [];
  });
};

export { knownChoices, ownChoices };

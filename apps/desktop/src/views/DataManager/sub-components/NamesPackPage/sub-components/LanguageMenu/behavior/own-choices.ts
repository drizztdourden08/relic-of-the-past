/* @layer renderer-components @kind logic */
import { languageFamily, packLanguageOf } from '@rotp/languages';
import type { LanguageSetSummary, PackLanguage } from '@rotp/languages';

const ownChoices = (taken: ReadonlySet<string>, sets: LanguageSetSummary[]): PackLanguage[] => (
  sets.flatMap((set) => {
    if (set.origin === 'rom' || taken.has(set.id)) return [];
    const shared = [set.base, languageFamily(set.base) ?? set.base];
    return packLanguageOf(set, new Set([...taken, ...shared])) ?? [];
  })
);

export { ownChoices };

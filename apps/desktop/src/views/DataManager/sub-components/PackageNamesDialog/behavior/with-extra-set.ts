/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';

const withExtraSet = (sets: LanguageSet[], id: string, next: LanguageSet): LanguageSet[] => (
  sets.some((one) => one.id === id) ? sets : [...sets, next]
);

export { withExtraSet };

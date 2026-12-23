/* @layer renderer-components @kind logic */
import { packKeyFor } from '@rotp/languages';
import type { LanguageSet, NamePackSummary } from '@rotp/languages';

const coversLanguage = (pack: NamePackSummary, set: LanguageSet): boolean => (
  packKeyFor(Object.fromEntries(pack.languages.map((language) => [language.key, {}])), set) !== null
);

export { coversLanguage };

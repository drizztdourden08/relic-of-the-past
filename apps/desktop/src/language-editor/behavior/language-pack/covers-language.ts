/* @layer renderer-components @kind logic */
import { languageKeyFor } from '@rotp/languages';
import type { LanguageSet, NamePackSummary } from '@rotp/languages';

const coversLanguage = ({ languages }: NamePackSummary, set: LanguageSet): boolean =>
  languageKeyFor(languages.map(({ key }) => key), set) !== null;

export { coversLanguage };

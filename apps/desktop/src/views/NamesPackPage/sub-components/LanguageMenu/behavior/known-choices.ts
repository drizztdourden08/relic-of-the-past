/* @layer renderer-components @kind logic */
import { LANGUAGE_NAMES, languageOfCode } from '@rotp/languages';
import type { PackLanguage } from '@rotp/languages';

const knownChoices = (taken: ReadonlySet<string>): PackLanguage[] => (
  [...LANGUAGE_NAMES.keys()].filter((code) => !taken.has(code)).map((code) => languageOfCode(code))
);

export { knownChoices };

/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import type { KeptParts } from '@app/storage/languages-store';
import { KEPT_PART_KEYS } from './kept-parts.constants';

const withKeptParts = (set: LanguageSet, parts: KeptParts): LanguageSet => {
  const restored: LanguageSet = { ...set, ...parts };
  for (const key of KEPT_PART_KEYS) {
    if (parts[key] === undefined) delete restored[key];
  }
  return restored;
};

export { withKeptParts };

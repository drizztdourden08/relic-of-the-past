/* @layer renderer-components @kind logic */
import { languageFamily } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';

const canPackage = (set: Pick<LanguageSet, 'base'>): boolean => languageFamily(set.base) !== null;

export { canPackage };

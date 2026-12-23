/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';

const countOwnNames = (set: LanguageSet): number => (set.nameVariables ?? []).filter((row) => row.origin === 'user').length;

export { countOwnNames };

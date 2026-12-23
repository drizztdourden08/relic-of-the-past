/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import type { KeptParts } from '@app/storage/languages-store';

const withKeptParts = (set: LanguageSet, parts: KeptParts): LanguageSet => ({ ...set, ...parts });

export { withKeptParts };

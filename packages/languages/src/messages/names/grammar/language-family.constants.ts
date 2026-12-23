/* @layer shared-game @kind constants */
import type { LanguageFamily } from './grammar.type';

const FAMILY_OF_BASE: Record<string, LanguageFamily> = {
  us: 'en',
  en: 'en',
  de: 'de',
  fr: 'fr',
  'fr-c': 'fr',
  ja: 'ja',
};

export { FAMILY_OF_BASE };

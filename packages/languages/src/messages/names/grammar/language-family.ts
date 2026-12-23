/* @layer shared-game @kind logic */
import type { LanguageFamily } from './grammar.type';

const FAMILY_OF_BASE: Record<string, LanguageFamily> = {
  us: 'en',
  en: 'en',
  de: 'de',
  fr: 'fr',
  'fr-c': 'fr',
  ja: 'ja',
};

const languageFamily = (base: string): LanguageFamily | null => FAMILY_OF_BASE[base] ?? null;

export { languageFamily };

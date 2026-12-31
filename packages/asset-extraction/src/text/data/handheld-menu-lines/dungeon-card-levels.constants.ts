/* @layer shared-asset-extraction @kind constants */
import type { HandheldMenuLanguage } from './handheld-menu-lines.type';

const CARD_LEVEL_WORDS: Readonly<Record<HandheldMenuLanguage, string>> = {
  en: 'Level',
  de: 'Level',
  es: 'Nivel',
  fr: 'Niveau',
  it: 'Livello',
  ja: 'レベル',
  nl: 'Level',
  pl: 'Poziom',
  pt: 'Nível',
  sv: 'Nivå',
};

export { CARD_LEVEL_WORDS };

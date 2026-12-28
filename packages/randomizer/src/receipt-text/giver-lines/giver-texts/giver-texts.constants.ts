/* @layer shared-game @kind constants */
import type { ReceiptLanguage } from '../../receipt-texts/receipt-language.type';
import { DUTCH_GIVERS } from './dutch-givers.constants';
import { ENGLISH_GIVERS } from './english-givers.constants';
import { FRENCH_GIVERS } from './french-givers.constants';
import { GERMAN_GIVERS } from './german-givers.constants';
import type { GiverTexts } from './giver-texts.type';
import { ITALIAN_GIVERS } from './italian-givers.constants';
import { JAPANESE_GIVERS } from './japanese-givers.constants';
import { POLISH_GIVERS } from './polish-givers.constants';
import { PORTUGUESE_GIVERS } from './portuguese-givers.constants';
import { SPANISH_GIVERS } from './spanish-givers.constants';
import { SWEDISH_GIVERS } from './swedish-givers.constants';

const GIVER_TEXTS: Readonly<Record<ReceiptLanguage, GiverTexts>> = {
  en: ENGLISH_GIVERS,
  fr: FRENCH_GIVERS,
  de: GERMAN_GIVERS,
  it: ITALIAN_GIVERS,
  es: SPANISH_GIVERS,
  pt: PORTUGUESE_GIVERS,
  pl: POLISH_GIVERS,
  nl: DUTCH_GIVERS,
  sv: SWEDISH_GIVERS,
  ja: JAPANESE_GIVERS,
};

export { GIVER_TEXTS };

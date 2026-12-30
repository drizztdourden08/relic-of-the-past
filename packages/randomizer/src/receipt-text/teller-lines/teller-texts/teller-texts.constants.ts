/* @layer shared-game @kind constants */
import { DUTCH_TELLERS } from './dutch-tellers.constants';
import { ENGLISH_TELLERS } from './english-tellers.constants';
import { FRENCH_TELLERS } from './french-tellers.constants';
import { GERMAN_TELLERS } from './german-tellers.constants';
import { ITALIAN_TELLERS } from './italian-tellers.constants';
import { JAPANESE_TELLERS } from './japanese-tellers.constants';
import { POLISH_TELLERS } from './polish-tellers.constants';
import { PORTUGUESE_TELLERS } from './portuguese-tellers.constants';
import { SPANISH_TELLERS } from './spanish-tellers.constants';
import { SWEDISH_TELLERS } from './swedish-tellers.constants';
import type { ReceiptLanguage } from '../../receipt-texts/receipt-language.type';
import type { TellerTexts } from './teller-texts.type';

const TELLER_TEXTS: Readonly<Record<ReceiptLanguage, TellerTexts>> = {
  en: ENGLISH_TELLERS,
  fr: FRENCH_TELLERS,
  de: GERMAN_TELLERS,
  it: ITALIAN_TELLERS,
  es: SPANISH_TELLERS,
  pt: PORTUGUESE_TELLERS,
  pl: POLISH_TELLERS,
  nl: DUTCH_TELLERS,
  sv: SWEDISH_TELLERS,
  ja: JAPANESE_TELLERS,
};

export { TELLER_TEXTS };

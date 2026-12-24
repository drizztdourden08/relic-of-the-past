/* @layer shared-game @kind constants */
import { DUTCH_TEXTS } from './dutch-texts.constants';
import { FRENCH_TEXTS } from './french-texts.constants';
import { GERMAN_TEXTS } from './german-texts.constants';
import { ITALIAN_TEXTS } from './italian-texts.constants';
import { JAPANESE_TEXTS } from './japanese-texts.constants';
import { POLISH_TEXTS } from './polish-texts.constants';
import { PORTUGUESE_TEXTS } from './portuguese-texts.constants';
import { SPANISH_TEXTS } from './spanish-texts.constants';
import { SWEDISH_TEXTS } from './swedish-texts.constants';
import type { ReceiptLanguage } from './receipt-language.type';
import type { TranslatedTexts } from './receipt-texts.type';

const RECEIPT_TEXTS: Readonly<Record<Exclude<ReceiptLanguage, 'en'>, TranslatedTexts>> = {
  fr: FRENCH_TEXTS,
  de: GERMAN_TEXTS,
  it: ITALIAN_TEXTS,
  es: SPANISH_TEXTS,
  pt: PORTUGUESE_TEXTS,
  pl: POLISH_TEXTS,
  nl: DUTCH_TEXTS,
  sv: SWEDISH_TEXTS,
  ja: JAPANESE_TEXTS,
};

export { RECEIPT_TEXTS };

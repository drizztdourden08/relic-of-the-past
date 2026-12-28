/* @layer shared-game @kind constants */
import { DUTCH_HINTS } from './dutch-hints.constants';
import { ENGLISH_HINTS } from './english-hints.constants';
import { FRENCH_HINTS } from './french-hints.constants';
import { GERMAN_HINTS } from './german-hints.constants';
import { ITALIAN_HINTS } from './italian-hints.constants';
import { JAPANESE_HINTS } from './japanese-hints.constants';
import { POLISH_HINTS } from './polish-hints.constants';
import { PORTUGUESE_HINTS } from './portuguese-hints.constants';
import { SPANISH_HINTS } from './spanish-hints.constants';
import { SWEDISH_HINTS } from './swedish-hints.constants';
import type { ReceiptLanguage } from '../../receipt-texts/receipt-language.type';
import type { HintTexts } from './hint-texts.type';

const HINT_TEXTS: Readonly<Record<ReceiptLanguage, HintTexts>> = {
  en: ENGLISH_HINTS,
  fr: FRENCH_HINTS,
  de: GERMAN_HINTS,
  it: ITALIAN_HINTS,
  es: SPANISH_HINTS,
  pt: PORTUGUESE_HINTS,
  pl: POLISH_HINTS,
  nl: DUTCH_HINTS,
  sv: SWEDISH_HINTS,
  ja: JAPANESE_HINTS,
};

export { HINT_TEXTS };

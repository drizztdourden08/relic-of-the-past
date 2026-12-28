/* @layer shared-game @kind constants */
import type { ReceiptLanguage } from '../../receipt-texts/receipt-language.type';
import { DUTCH_GUIDES } from './dutch-guides.constants';
import { ENGLISH_GUIDES } from './english-guides.constants';
import { FRENCH_GUIDES } from './french-guides.constants';
import { GERMAN_GUIDES } from './german-guides.constants';
import type { GuideTexts } from './guide-texts.type';
import { ITALIAN_GUIDES } from './italian-guides.constants';
import { JAPANESE_GUIDES } from './japanese-guides.constants';
import { POLISH_GUIDES } from './polish-guides.constants';
import { PORTUGUESE_GUIDES } from './portuguese-guides.constants';
import { SPANISH_GUIDES } from './spanish-guides.constants';
import { SWEDISH_GUIDES } from './swedish-guides.constants';

const GUIDE_TEXTS: Readonly<Record<ReceiptLanguage, GuideTexts>> = {
  en: ENGLISH_GUIDES,
  fr: FRENCH_GUIDES,
  de: GERMAN_GUIDES,
  it: ITALIAN_GUIDES,
  es: SPANISH_GUIDES,
  pt: PORTUGUESE_GUIDES,
  pl: POLISH_GUIDES,
  nl: DUTCH_GUIDES,
  sv: SWEDISH_GUIDES,
  ja: JAPANESE_GUIDES,
};

export { GUIDE_TEXTS };

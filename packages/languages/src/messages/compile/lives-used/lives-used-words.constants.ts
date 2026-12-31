/* @layer shared-game @kind constants */
import type { QuarterMagicLanguage } from '@rotp/asset-extraction';

const LIVES_USED_WORDS: Readonly<Record<QuarterMagicLanguage, string>> = {
  en: 'TOTAL LIVES USED',
  de: 'LEBEN INSGESAMT',
  es: 'VIDAS USADAS',
  fr: 'VIES UTILISEES',
  it: 'VITE USATE',
  ja: 'TOTAL LIVES USED',
  nl: 'GEBRUIKTE LEVENS',
  pl: 'ZUZYTE ZYCIA',
  pt: 'VIDAS USADAS',
  sv: 'TOTALT ANTAL LIV',
};

export { LIVES_USED_WORDS };

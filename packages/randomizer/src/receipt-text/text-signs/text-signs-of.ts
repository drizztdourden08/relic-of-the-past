/* @layer shared-game @kind logic */
import type { ReceiptLanguage } from '../receipt-texts/receipt-language.type';
import { JAPANESE_SIGNS, LATIN_SIGNS } from './text-signs.constants';
import type { TextSigns } from './text-signs.type';

const textSignsOf = (language: ReceiptLanguage): TextSigns => (language === 'ja' ? JAPANESE_SIGNS : LATIN_SIGNS);

export { textSignsOf };

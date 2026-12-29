/* @layer shared-asset-extraction @kind logic */
import { plainQuarterMagicLines } from '../quarter-magic-lines/plain-quarter-magic-lines';
import { receiptTemplateTexts } from './receipt-template-texts';
import { templateLanguage } from './template-language';

const randomizerTemplateTexts = (...codes: readonly string[]): readonly string[] => {
  const language = templateLanguage(...codes);
  return [...receiptTemplateTexts(language), ...plainQuarterMagicLines(language)];
};

export { randomizerTemplateTexts };

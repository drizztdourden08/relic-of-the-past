/* @layer shared-asset-extraction @kind logic */
import { groveLines } from '../grove-lines/grove-lines';
import { plainQuarterMagicLines } from '../quarter-magic-lines/plain-quarter-magic-lines';
import { withHandheldMenuLines } from '../handheld-menu-lines/with-handheld-menu-lines';
import { receiptTemplateTexts } from './receipt-template-texts';
import { templateLanguage } from './template-language';

const randomizerTemplateTexts = (...codes: readonly string[]): readonly string[] => {
  const language = templateLanguage(...codes);
  return withHandheldMenuLines([...receiptTemplateTexts(language), ...plainQuarterMagicLines(language), ...groveLines(language)], language);
};

export { randomizerTemplateTexts };

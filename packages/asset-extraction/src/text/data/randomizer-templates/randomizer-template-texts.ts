/* @layer shared-asset-extraction @kind logic */
import { withBeeShopLines } from '../bee-shop-lines/with-bee-shop-lines';
import { groveLines } from '../grove-lines/grove-lines';
import { palaceLines } from '../palace-lines/palace-lines';
import { plainQuarterMagicLines } from '../quarter-magic-lines/plain-quarter-magic-lines';
import { riddleLines } from '../riddle-lines/riddle-lines';
import { receiptTemplateTexts } from './receipt-template-texts';
import { templateLanguage } from './template-language';

const randomizerTemplateTexts = (...codes: readonly string[]): readonly string[] => {
  const language = templateLanguage(...codes);
  return withBeeShopLines([
    ...receiptTemplateTexts(language), ...plainQuarterMagicLines(language), ...groveLines(language), ...palaceLines(language),
    ...riddleLines(language),
  ], language);
};

export { randomizerTemplateTexts };

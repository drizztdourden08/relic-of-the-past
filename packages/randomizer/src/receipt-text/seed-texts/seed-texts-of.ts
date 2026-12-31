/* @layer shared-game @kind logic */
import { GIVER_TEXTS } from '../giver-lines/giver-texts/giver-texts.constants';
import { GOAL_PHRASES } from '../goal-lines/goal-lines.constants';
import { GUIDE_TEXTS } from '../guide-lines/guide-texts/guide-texts.constants';
import { HINT_TEXTS } from '../hint-lines/hint-texts/hint-texts.constants';
import { MINIGAME_TEXTS } from '../minigame-lines/minigame-texts.constants';
import type { ReceiptLanguage } from '../receipt-texts/receipt-language.type';
import { RECEIPT_TEXTS } from '../receipt-texts/receipt-texts.constants';
import { SELLER_PHRASES } from '../seller-words/seller-words.constants';
import { TELLER_TEXTS } from '../teller-lines/teller-texts/teller-texts.constants';
import { textSignsOf } from '../text-signs';
import { textLeaves } from './text-leaves';

const seedTextsOf = (language: Exclude<ReceiptLanguage, 'en'>): readonly string[] => textLeaves([
  ...[RECEIPT_TEXTS, GIVER_TEXTS, GOAL_PHRASES, GUIDE_TEXTS, HINT_TEXTS, MINIGAME_TEXTS, SELLER_PHRASES, TELLER_TEXTS]
    .map((texts) => texts[language]),
  textSignsOf(language),
]);

export { seedTextsOf };

/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import { drawableLines, ENGLISH_VOICE } from '../receipt-voice';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import { locationLine } from './location-line';
import { pairLine } from './pair-line';
import type { ReceiptLine } from '@rotp/game-core';
import type { TelepathicHint } from '../../world/telepathic-hints';
import type { ReceiptVoice } from '../receipt-voice';
import type { PlacedItems } from './hint-lines.type';

const hintLineOf = (hint: TelepathicHint, items: PlacedItems, voice: ReceiptVoice = ENGLISH_VOICE): ReceiptLine => {
  const { fillers, sign } = HINT_TEXTS[voice.language];
  if (hint.kind === 'filler') return drawableLines(itemAt(fillers, hint.line), voice);
  if (hint.kind === 'sign') return drawableLines(sign[hint.mode], voice);
  return hint.kind === 'pair' ? pairLine(hint, items, voice) : locationLine(hint, items, voice);
};

export { hintLineOf };

/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import { drawableLines, ENGLISH_VOICE } from '../receipt-voice';
import { farLine } from './far-line';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import { locationLine } from './location-line';
import { pairLine } from './pair-line';
import type { ReceiptLine } from '@rotp/game-core';
import type { ShownPlayerOf, TelepathicHint } from '../../world/telepathic-hints';
import type { ReceiptVoice } from '../receipt-voice';
import type { HintLineSources, PlacedItems } from './hint-lines.type';

const toldLine = (hint: Exclude<TelepathicHint, { kind: 'filler' | 'sign' }>, sources: HintLineSources): ReceiptLine => {
  if (hint.kind === 'far') return farLine(hint, sources);
  return hint.kind === 'pair' ? pairLine(hint, sources) : locationLine(hint, sources);
};

const hintLineOf = (
  hint: TelepathicHint, items: PlacedItems, voice: ReceiptVoice = ENGLISH_VOICE, shownPlayerOf?: ShownPlayerOf,
): ReceiptLine => {
  const { fillers, sign } = HINT_TEXTS[voice.language];
  if (hint.kind === 'filler') return drawableLines(itemAt(fillers, hint.line), voice);
  if (hint.kind === 'sign') return drawableLines(sign[hint.mode], voice);
  return toldLine(hint, { items, voice, shownPlayerOf });
};

export { hintLineOf };

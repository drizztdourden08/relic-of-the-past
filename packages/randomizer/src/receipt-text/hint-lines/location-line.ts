/* @layer shared-game @kind logic */
import { itemKeyName } from '../../world/display-names/item-key-name';
import { locationTextOf } from '../location-text';
import { numberedItemLabel } from '../numbered-item-label';
import { fillLines } from '../receipt-voice';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';
import type { HintOf, PlacedItems } from './hint-lines.type';

const locationLine = (
  { kind, location }: HintOf<'place' | 'item'>, items: PlacedItems, voice: ReceiptVoice,
): ReceiptLine => {
  const item = numberedItemLabel(itemKeyName(items[location]), undefined, voice);
  return fillLines(HINT_TEXTS[voice.language][kind], { item, place: locationTextOf(location, voice) }, voice);
};

export { locationLine };

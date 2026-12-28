/* @layer shared-game @kind logic */
import { itemKeyName } from '../../world/display-names/item-key-name';
import { locationTextOf } from '../location-text';
import { numberedItemLabel } from '../numbered-item-label';
import { fillLines } from '../receipt-voice';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import { ownedItemText } from './owned-item-text';
import type { ReceiptLine } from '@rotp/game-core';
import type { HintLineSources, HintOf } from './hint-lines.type';

const locationLine = (hint: HintOf<'place' | 'item'>, sources: HintLineSources): ReceiptLine => {
  const { items, voice } = sources;
  const { kind, location } = hint;
  const foreign = hint.kind === 'place' ? hint.foreign : undefined;
  const item = foreign === undefined
    ? numberedItemLabel(itemKeyName(items[location]), undefined, voice)
    : ownedItemText(foreign, sources);
  return fillLines(HINT_TEXTS[voice.language][kind], { item, place: locationTextOf(location, voice) }, voice);
};

export { locationLine };

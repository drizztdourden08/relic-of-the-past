/* @layer shared-game @kind logic */
import { isGiverLocation } from '../../world/location-record';
import { locationTextOf } from '../location-text';
import { fillLines } from '../receipt-voice';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import { ownedItemText } from './owned-item-text';
import { placedItemText } from './placed-item-text';
import type { ReceiptLine } from '@rotp/game-core';
import type { HintLineSources, HintOf } from './hint-lines.type';

const locationLine = (hint: HintOf<'place' | 'item'>, sources: HintLineSources): ReceiptLine => {
  const { voice } = sources;
  const { kind, location } = hint;
  const foreign = hint.kind === 'place' ? hint.foreign : undefined;
  const item = foreign === undefined
    ? placedItemText(location, sources)
    : ownedItemText(foreign, sources);
  const says = isGiverLocation(location) ? 'giver' : kind;
  return fillLines(HINT_TEXTS[voice.language][says], { item, place: locationTextOf(location, voice) }, voice);
};

export { locationLine };

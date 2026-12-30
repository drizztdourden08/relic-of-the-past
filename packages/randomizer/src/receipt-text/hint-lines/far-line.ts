/* @layer shared-game @kind logic */
import { isGiverLocation } from '../../world/location-record';
import { knownPlaceOf } from '../foreign-name';
import { locationTextOf } from '../location-text';
import { numberedItemLabel } from '../numbered-item-label';
import { fillLines } from '../receipt-voice';
import { toldLineOf } from '../spoken-line';
import { cutWords } from './cut-words';
import { hintPlayerText } from './hint-player-text';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';
import type { HintLineSources, HintOf } from './hint-lines.type';

const farPlaceOf = ({ place, game }: HintOf<'far'>, voice: ReceiptVoice) => {
  const known = knownPlaceOf(place, game);
  return known === undefined
    ? { text: cutWords(voice.spell?.(place) ?? place), isGiver: false }
    : { text: locationTextOf(known, { ...voice, ownPlace: undefined }), isGiver: isGiverLocation(known) };
};

const farLine = (hint: HintOf<'far'>, sources: HintLineSources): ReceiptLine => {
  const { voice } = sources;
  const texts = HINT_TEXTS[voice.language];
  const shownPlayer = hintPlayerText(hint.player, sources);
  const { text, isGiver } = farPlaceOf(hint, voice);
  const { far, farAlone } = shownPlayer === undefined ? texts.hidden : texts;
  const values = {
    item: numberedItemLabel(hint.item, undefined, voice),
    place: text,
    player: shownPlayer ?? '',
  };
  const isDrawn = text !== '' && (voice.draws?.(text) ?? true);
  if (!isDrawn) return fillLines(farAlone, values, voice);
  return toldLineOf(isGiver && shownPlayer !== undefined ? texts.farGiver : far, values, voice);
};

export { farLine };

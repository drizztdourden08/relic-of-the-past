/* @layer shared-game @kind logic */
import { numberedItemLabel } from '../numbered-item-label';
import { fillLines } from '../receipt-voice';
import { cutWords } from './cut-words';
import { hintPlayerText } from './hint-player-text';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import type { ReceiptLine } from '@rotp/game-core';
import type { HintLineSources, HintOf } from './hint-lines.type';

const farLine = ({ item, place, player }: HintOf<'far'>, sources: HintLineSources): ReceiptLine => {
  const { voice } = sources;
  const texts = HINT_TEXTS[voice.language];
  const shownPlayer = hintPlayerText(player, sources);
  const { far, farAlone } = shownPlayer === undefined ? texts.hidden : texts;
  const shownPlace = cutWords(voice.spell?.(place) ?? place);
  const isDrawn = shownPlace !== '' && (voice.draws?.(shownPlace) ?? true);
  const values = {
    item: numberedItemLabel(item, undefined, voice),
    place: shownPlace,
    player: shownPlayer ?? '',
  };
  return fillLines(isDrawn ? far : farAlone, values, voice);
};

export { farLine };

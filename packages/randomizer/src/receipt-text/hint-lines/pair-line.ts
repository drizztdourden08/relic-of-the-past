/* @layer shared-game @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import { itemKeyName } from '../../world/display-names/item-key-name';
import { numberedItemLabel } from '../numbered-item-label';
import { fillLines } from '../receipt-voice';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import { ownedItemText } from './owned-item-text';
import type { ReceiptLine } from '@rotp/game-core';
import type { CheckId } from '@rotp/game-data';
import type { ReceiptVoice } from '../receipt-voice';
import type { HintLineSources, HintOf } from './hint-lines.type';

const dungeonTextOf = (check: CheckId, { nameOf }: ReceiptVoice): string => {
  const { dungeonId } = getCheck(check);
  return dungeonId === undefined ? '' : nameOf?.(dungeonId) ?? getDungeon(dungeonId).name;
};

const pairLine = ({ locations, foreign }: HintOf<'pair'>, sources: HintLineSources): ReceiptLine => {
  const { items, voice } = sources;
  const labelAt = (side: 0 | 1): string => {
    const owned = foreign?.[side];
    return owned === undefined
      ? numberedItemLabel(itemKeyName(items[locations[side]]), undefined, voice)
      : ownedItemText(owned, sources);
  };
  const values = { dungeon: dungeonTextOf(locations[0], voice), first: labelAt(0), second: labelAt(1) };
  return fillLines(HINT_TEXTS[voice.language].pair, values, voice);
};

export { pairLine };

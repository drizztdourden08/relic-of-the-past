/* @layer shared-game @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import { itemKeyName } from '../../world/display-names/item-key-name';
import { numberedItemLabel } from '../numbered-item-label';
import { fillLines } from '../receipt-voice';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import type { ReceiptLine } from '@rotp/game-core';
import type { CheckId } from '@rotp/game-data';
import type { ReceiptVoice } from '../receipt-voice';
import type { HintOf, PlacedItems } from './hint-lines.type';

const dungeonTextOf = (check: CheckId, { nameOf }: ReceiptVoice): string => {
  const { dungeonId } = getCheck(check);
  return dungeonId === undefined ? '' : nameOf?.(dungeonId) ?? getDungeon(dungeonId).name;
};

const pairLine = ({ locations: [first, second] }: HintOf<'pair'>, items: PlacedItems, voice: ReceiptVoice): ReceiptLine => {
  const labelAt = (check: CheckId): string => numberedItemLabel(itemKeyName(items[check]), undefined, voice);
  const values = { dungeon: dungeonTextOf(first, voice), first: labelAt(first), second: labelAt(second) };
  return fillLines(HINT_TEXTS[voice.language].pair, values, voice);
};

export { pairLine };

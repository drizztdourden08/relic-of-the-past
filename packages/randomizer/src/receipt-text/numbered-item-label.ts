/* @layer shared-game @kind logic */
import { itemKeyOfName } from '../world/display-names/item-key-name';
import { primary } from './highlight-markup/primary';
import { countClassOf } from './receipt-counts';
import { completesHeart } from './receipt-flavour/completes-heart';
import { DUNGEON_ITEM_RE, PIECES_PER_HEART, PROGRESSIVE_PREFIX } from './receipt-text.constants';
import { ENGLISH_VOICE, fillText, itemText } from './receipt-voice';
import type { ReceiptCount } from './receipt-counts';
import type { ReceiptVoice } from './receipt-voice';

const shownNameOf = (itemName: string, isTiered: boolean, voice: ReceiptVoice): string => {
  const shown = itemText(itemName, voice);
  if (voice.nameOf !== undefined) return shown;
  const isRenamed = voice.renamed?.(itemKeyOfName(itemName)) !== undefined;
  if (isTiered && !isRenamed) return itemName.slice(PROGRESSIVE_PREFIX.length);
  return shown.replace(DUNGEON_ITEM_RE, '$1 of $2');
};

const templateOf = (countClass: string | undefined, count: ReceiptCount, voice: ReceiptVoice): string => {
  const { labels } = voice.texts;
  if (countClass === 'heart-piece') {
    return completesHeart(count) ? labels.wholeHeart : labels.heartPiece;
  }
  if (countClass === 'triforce' && count.required !== undefined) return labels.triforceGoal;
  return countClass?.startsWith('progressive:') ? labels.tier : labels.counted;
};

const numberedItemLabel = (
  itemName: string, count: ReceiptCount | undefined, voice: ReceiptVoice = ENGLISH_VOICE,
): string => {
  if (count === undefined) return primary(shownNameOf(itemName, false, voice));
  const countClass = countClassOf(itemKeyOfName(itemName));
  const isTiered = countClass?.startsWith('progressive:') ?? false;
  return fillText(templateOf(countClass, count, voice), {
    item: primary(shownNameOf(itemName, isTiered, voice)),
    ordinal: String(count.ordinal),
    total: String(count.total),
    required: String(count.required),
    step: String(((count.ordinal - 1) % PIECES_PER_HEART) + 1),
  });
};

export { numberedItemLabel };

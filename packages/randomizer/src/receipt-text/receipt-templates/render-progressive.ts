/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { PROGRESSIVE_PREFIX } from '../receipt-text.constants';
import { ENGLISH_VOICE, fillLine, itemText } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';

const renderProgressive = (slot: string, voice: ReceiptVoice = ENGLISH_VOICE): string => {
  const item = voice.nameOf === undefined ? slot.toLowerCase() : itemText(`${PROGRESSIVE_PREFIX}${slot}`, voice);
  return fillLine(voice.texts.arrivals.progressive, { item: primary(item) }, voice);
};

export { renderProgressive };

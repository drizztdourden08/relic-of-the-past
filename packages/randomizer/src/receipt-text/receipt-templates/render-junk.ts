/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { ENGLISH_VOICE, fillLine, itemText } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';

const renderJunk = (item: string, voice: ReceiptVoice = ENGLISH_VOICE, kind: 'junk' | 'money' | 'trap' = 'junk'): string =>
  fillLine(voice.texts.arrivals[kind], { item: primary(itemText(item, voice)) }, voice);

export { renderJunk };

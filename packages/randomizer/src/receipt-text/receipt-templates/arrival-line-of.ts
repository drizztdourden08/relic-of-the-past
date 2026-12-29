/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { ENGLISH_VOICE, fillLines, itemText } from '../receipt-voice';
import { renderFromServer } from './render-from-server';
import { renderOnline } from './render-online';
import { senderText } from './sender-text';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';

const arrivalLineOf = (sender: string | null | undefined, itemName: string, voice?: ReceiptVoice): ReceiptLine => {
  if (voice === undefined) {
    return sender === null ? renderFromServer(itemName) : renderOnline(sender ?? ENGLISH_VOICE.texts.arrivals.anotherSender, itemName);
  }
  const { fromServer, online } = voice.texts.arrivals;
  const item = primary(itemText(itemName, voice));
  return sender === null
    ? fillLines(fromServer, { item }, voice)
    : fillLines(online, { item, player: senderText(sender, voice) }, voice);
};

export { arrivalLineOf };

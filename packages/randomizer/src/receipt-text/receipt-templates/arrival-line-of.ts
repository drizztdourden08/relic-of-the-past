/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { fillLines, itemText, playerText } from '../receipt-voice';
import { renderFromServer } from './render-from-server';
import { renderOnline } from './render-online';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';

const arrivalLineOf = (sender: string | null, itemName: string, voice?: ReceiptVoice): ReceiptLine => {
  if (voice === undefined) return sender === null ? renderFromServer(itemName) : renderOnline(sender, itemName);
  const { fromServer, online } = voice.texts.arrivals;
  const item = primary(itemText(itemName, voice));
  return sender === null
    ? fillLines(fromServer, { item }, voice)
    : fillLines(online, { item, player: playerText(sender, voice) }, voice);
};

export { arrivalLineOf };

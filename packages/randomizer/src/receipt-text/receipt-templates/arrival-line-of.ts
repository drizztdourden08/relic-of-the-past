/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { fillLines, itemText, playerText } from '../receipt-voice';
import { renderFromServer } from './render-from-server';
import { renderOnline } from './render-online';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';

const arrivalLineOf = (sender: string | null | undefined, itemName: string, voice?: ReceiptVoice): ReceiptLine => {
  if (voice === undefined) return sender === null ? renderFromServer(itemName) : renderOnline(sender, itemName);
  const { arrivals } = voice.texts;
  const item = primary(itemText(itemName, voice));
  if (sender === null) return fillLines(arrivals.fromServer, { item }, voice);
  const player = playerText(sender, voice);
  return player === undefined ? fillLines(arrivals.hidden.online, { item }, voice) : fillLines(arrivals.online, { item, player }, voice);
};

export { arrivalLineOf };

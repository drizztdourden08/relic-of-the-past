/* @layer shared-game @kind logic */
import { fillLines, pluralText } from '../receipt-voice';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';

const pondConsolationLine = (refund: number, voice: ReceiptVoice): ReceiptLine => {
  const { demand, pond } = voice.texts;
  const values = { price: String(refund), rupees: pluralText(demand.amounts.rupees, refund, voice) };
  return fillLines(pond.consolation, values, voice);
};

export { pondConsolationLine };

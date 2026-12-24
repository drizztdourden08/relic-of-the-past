/* @layer shared-game @kind logic */
import { fillLines, pluralText } from '../receipt-voice';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';

const pondPriceLine = (price: number, voice: ReceiptVoice): ReceiptLine => {
  const { demand, pond } = voice.texts;
  const values = { price: String(price), rupees: pluralText(demand.amounts.rupees, price, voice) };
  return fillLines(price <= 0 ? pond.freeToss : pond.paidToss, values, voice);
};

export { pondPriceLine };

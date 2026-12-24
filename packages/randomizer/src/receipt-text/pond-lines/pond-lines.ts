/* @layer shared-game @kind logic */
import { drawableLines, ENGLISH_VOICE } from '../receipt-voice';
import { pondConsolationLine } from './pond-consolation-line';
import { pondPriceLine } from './pond-price-line';
import type { PondPlan } from '../../world/pond/pond-profile.type';
import type { ReceiptVoice } from '../receipt-voice';
import type { PondLineSet } from './pond-lines.type';

const distinct = (amounts: readonly number[], keep: (amount: number) => boolean): number[] =>
  [...new Set(amounts.filter(keep))];

const pondLinesOf = (plan: PondPlan, voice: ReceiptVoice = ENGLISH_VOICE): PondLineSet => {
  const { awardLast, awardMore, closed } = voice.texts.pond;
  const prices = distinct(plan.throws.map((entry) => entry.price), () => true);
  const refunds = distinct(plan.throws.map((entry) => entry.refund), (refund) => refund > 0);
  return {
    prices,
    refunds,
    lines: [
      ...prices.map((price) => pondPriceLine(price, voice)),
      ...refunds.map((refund) => pondConsolationLine(refund, voice)),
      ...[awardMore, awardLast, closed].map((lines) => drawableLines(lines, voice)),
    ],
  };
};

export { pondLinesOf };

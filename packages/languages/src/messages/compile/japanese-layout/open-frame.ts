/* @layer shared-game @kind logic */
import { EMPTY_FRAME_WORD, FRAME_TOP } from './japanese-layout.constants';
import type { Stripe } from './japanese-layout.type';

const openFrame = (frame: readonly Stripe[], words: readonly Stripe[]): Stripe[] => {
  const [line] = words;
  if (!line) return [...frame];
  const from = line.address % FRAME_TOP.columns;
  const isUnder = (address: number): boolean => {
    const column = address - FRAME_TOP.address;
    return column >= from && column < from + line.words.length;
  };
  return frame.map((stripe) => (
    stripe.isVertical || stripe.repeats > 0 ? stripe
      : { ...stripe, words: stripe.words.map((word, i) => (isUnder(stripe.address + i) ? EMPTY_FRAME_WORD : word)) }
  ));
};

export { openFrame };

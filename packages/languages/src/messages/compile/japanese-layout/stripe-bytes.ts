/* @layer shared-game @kind logic */
import { STREAM_END } from './japanese-layout.constants';
import type { Stripe } from './japanese-layout.type';

const stripeBytes = (stripes: readonly Stripe[]): Uint8Array => Uint8Array.from([
  ...stripes.flatMap(({ address, isVertical, repeats, words }) => {
    const length = (repeats > 0 ? repeats : words.length * 2) - 1;
    const flags = (isVertical ? 0x80 : 0) | (repeats > 0 ? 0x40 : 0) | (length >> 8);
    return [address >> 8, address & 0xff, flags, length & 0xff, ...words.flatMap((word) => [word & 0xff, word >> 8])];
  }),
  STREAM_END,
]);

export { stripeBytes };

/* @layer shared-game @kind logic */
import type { Stripe } from './japanese-layout.type';

const HEADER_BYTES = 4;
const VERTICAL = 0x80;
const REPEATED = 0x40;
const LENGTH_HIGH = 0x3f;
const END = 0x80;

const stripesOf = (bytes: Uint8Array): Stripe[] => {
  const stripes: Stripe[] = [];
  let at = 0;
  while (at + HEADER_BYTES <= bytes.length && ((bytes[at] ?? END) & END) === 0) {
    const flags = bytes[at + 2] ?? 0;
    const length = (((flags & LENGTH_HIGH) << 8) | (bytes[at + 3] ?? 0)) + 1;
    const isRepeated = (flags & REPEATED) !== 0;
    const payload = isRepeated ? 2 : length;
    const words = Array.from({ length: payload / 2 }, (_, i) => (
      (bytes[at + HEADER_BYTES + i * 2] ?? 0) | ((bytes[at + HEADER_BYTES + 1 + i * 2] ?? 0) << 8)
    ));
    stripes.push({
      address: ((bytes[at] ?? 0) << 8) | (bytes[at + 1] ?? 0), isVertical: (flags & VERTICAL) !== 0, repeats: isRepeated ? length : 0, words,
    });
    at += HEADER_BYTES + payload;
  }
  return stripes;
};

export { stripesOf };

/* @layer shared-game @kind logic */
import { HELD_GIFT_MARK } from './placement-reading.constants';
import type { ItemKey } from '../world/item-ids';

const heldGifts = {
  marksOf: (gifts: readonly ItemKey[]): string[] =>
    gifts.map((item, index) => `${HELD_GIFT_MARK}${index}:${item}`),
  read: (held: Iterable<string>): ItemKey[] =>
    [...held].filter((each) => each.startsWith(HELD_GIFT_MARK)).map((mark) => mark.slice(mark.lastIndexOf(':') + 1) as ItemKey),
} as const;

export { heldGifts };

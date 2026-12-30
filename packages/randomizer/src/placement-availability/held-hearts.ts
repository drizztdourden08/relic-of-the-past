/* @layer shared-game @kind logic */
import { HELD_HEARTS_MARK } from './placement-reading.constants';

const heldHearts = {
  markOf: (hearts: number): string => `${HELD_HEARTS_MARK}${hearts}`,
  read: (held: Iterable<string>): number => {
    const mark = [...held].find((each) => each.startsWith(HELD_HEARTS_MARK));
    return mark === undefined ? 0 : Number(mark.slice(HELD_HEARTS_MARK.length));
  },
} as const;

export { heldHearts };

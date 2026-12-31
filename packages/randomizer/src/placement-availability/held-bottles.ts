/* @layer shared-game @kind logic */
import { HELD_BOTTLES_MARK } from './placement-reading.constants';

const heldBottles = {
  markOf: (bottles: number): string => `${HELD_BOTTLES_MARK}${bottles}`,
  read: (held: Iterable<string>): number | null => {
    const mark = [...held].find((each) => each.startsWith(HELD_BOTTLES_MARK));
    return mark === undefined ? null : Number(mark.slice(HELD_BOTTLES_MARK.length));
  },
} as const;

export { heldBottles };

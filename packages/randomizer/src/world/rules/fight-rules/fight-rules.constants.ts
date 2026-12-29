/* @layer shared-game @kind constants */
import type { FightSide, HeartPlace, LimitedKind } from './fight-rules.type';

const FOE_COUNTS = [1, 2, 3, 4, 5, 8, 10] as const;

const FOE_USUAL = { magic: 1, arrows: 2, bombs: 4 } as const satisfies Record<LimitedKind, number>;

const USUAL_NEEDS: Readonly<Record<FightSide, Readonly<Record<LimitedKind, readonly number[]>>>> = {
  foes: {
    magic: FOE_COUNTS.map((count) => count * FOE_USUAL.magic),
    arrows: FOE_COUNTS.map((count) => count * FOE_USUAL.arrows),
    bombs: FOE_COUNTS.map((count) => count * FOE_USUAL.bombs),
  },
  bosses: {
    magic: [2, 4, 8, 10, 12, 16, 20, 32],
    arrows: [4, 8, 10, 12, 15, 18, 35],
    bombs: [5, 10],
  },
};

const HEART_PLACES: readonly HeartPlace[] = ['light', 'dark', 'bosses'];

const LIMITED_KINDS: readonly LimitedKind[] = ['magic', 'arrows', 'bombs'];

export { FOE_COUNTS, FOE_USUAL, HEART_PLACES, LIMITED_KINDS, USUAL_NEEDS };

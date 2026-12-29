/* @layer shared-game @kind constants */
const MOST_STUMPS = 3;
const MOST_STONES = 2;
const SIGN_CHANCE = 0.4;
const STONE_CHANCE = 0.3;
const MOST_BUSHES = 4;

const HIDDEN = { greenRupee: 1, bee: 3, bomb: 5, heart: 6, blueRupee: 7 } as const;
const HIDDEN_KINDS: readonly number[] = Object.values(HIDDEN);

export { HIDDEN_KINDS, MOST_BUSHES, MOST_STONES, MOST_STUMPS, SIGN_CHANCE, STONE_CHANCE };

/* @layer shared-game @kind constants */
const DIGGING_GAME_KEY = 'digging_game_shuffle';

const FIRST_DIG_RANGE = { min: 5, max: 25 } as const;
const PRIZE_ODDS_RANGE = { min: 64, max: 256 } as const;

export { DIGGING_GAME_KEY, FIRST_DIG_RANGE, PRIZE_ODDS_RANGE };

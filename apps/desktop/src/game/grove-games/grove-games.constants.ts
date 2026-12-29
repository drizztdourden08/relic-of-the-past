/* @layer bridge-wasm @kind constants */
const GROVE_GAME = { ball: 1, pots: 2 } as const;

const ALL_GROVE_GAMES = GROVE_GAME.ball + GROVE_GAME.pots;

const GROVE_LIST = { ball: 0, pots: 1 } as const;
const GROVE_OPENS = { start: 0, flute: 1, bird: 2 } as const;
const GROVE_TRICK = { pretend: 1, two: 2 } as const;

export { ALL_GROVE_GAMES, GROVE_GAME, GROVE_LIST, GROVE_OPENS, GROVE_TRICK };

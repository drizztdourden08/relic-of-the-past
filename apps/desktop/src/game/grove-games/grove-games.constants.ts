/* @layer bridge-wasm @kind constants */
const GROVE_GAME = { ball: 1, pots: 2 } as const;

const ALL_GROVE_GAMES = GROVE_GAME.ball + GROVE_GAME.pots;

export { ALL_GROVE_GAMES, GROVE_GAME };

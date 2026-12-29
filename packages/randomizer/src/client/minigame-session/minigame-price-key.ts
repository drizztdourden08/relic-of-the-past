/* @layer bridge-wasm @kind logic */
const minigamePriceKey = (game: number, round: number): string => `${game}:${round}`;

export { minigamePriceKey };

/* @layer bridge-wasm @kind logic */
const smoothShare = (share: number): number => share * share * (3 - 2 * share);

export { smoothShare };

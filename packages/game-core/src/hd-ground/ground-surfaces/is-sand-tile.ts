/* @layer bridge-wasm @kind logic */
import { SAND_INK } from './ground-surfaces.constants';

const isSandTile = (inks: Uint8Array): boolean => inks.includes(SAND_INK.flat) && inks.includes(SAND_INK.crest) && inks.every((ink) => ink === SAND_INK.flat || ink === SAND_INK.crest);

export { isSandTile };

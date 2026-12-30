/* @layer bridge-wasm @kind logic */
import { BIRD_PLACES } from './world-map-facts.constants';
import type { BirdLandings } from './world-map-facts.type';

const numbersOf = (bits: number): number[] =>
  Array.from({ length: BIRD_PLACES }, (_, place) => place + 1).filter((number) => ((bits >> (number - 1)) & 1) === 1);

const landingsOfMask = (mask: number): BirdLandings => ({ light: numbersOf(mask), dark: numbersOf(mask >> BIRD_PLACES) });

export { landingsOfMask };

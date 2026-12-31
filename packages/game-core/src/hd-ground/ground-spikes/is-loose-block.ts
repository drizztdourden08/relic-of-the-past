/* @layer bridge-wasm @kind logic */
import { BLOCK_INK, PATTERN_TILES, SLIDING_STEP } from './ground-spikes.constants';

const isLooseBlock = (ink: number): boolean => ink >= BLOCK_INK + SLIDING_STEP && ink < BLOCK_INK + SLIDING_STEP + PATTERN_TILES;

export { isLooseBlock };

/* @layer shared-together @kind logic */
import { WORLD } from './motion.constants';

const signedGap = (from: number, to: number): number => ((to - from + WORLD * 1.5) % WORLD) - WORLD / 2;

export { signedGap };

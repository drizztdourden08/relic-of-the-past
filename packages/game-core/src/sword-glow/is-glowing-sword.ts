/* @layer bridge-wasm @kind logic */
import { FIRST_GLOWING, LAST_GLOWING } from './sword-glow.constants';

const isGlowingSword = (level: number): boolean => level >= FIRST_GLOWING && level <= LAST_GLOWING;

export { isGlowingSword };

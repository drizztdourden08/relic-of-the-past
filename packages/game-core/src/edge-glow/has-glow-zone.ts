/* @layer bridge-wasm @kind logic */
import type { EdgeGlowState } from './edge-glow-programs.type';

const hasGlowZone = ({ black }: EdgeGlowState): boolean => Object.values(black).some((size) => size > 0);

export { hasGlowZone };

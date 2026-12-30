/* @layer bridge-wasm @kind logic */
import { SEAM_STEPS } from './renderer.constants';
import type { ShownPlace } from './renderer.type';

const seamShare = (part: ShownPlace, other: ShownPlace): number => Math.round(Math.min(part.share, other.share) * SEAM_STEPS) / SEAM_STEPS;

export { seamShare };

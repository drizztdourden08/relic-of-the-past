/* @layer bridge-wasm @kind data */
import { createGlowPass } from '../../entity-lights';
import type { GlowPass, MakePass } from './doors.type';

const GLOW_PASSES: readonly MakePass<GlowPass>[] = [createGlowPass];

export { GLOW_PASSES };

/* @layer bridge-wasm @kind constants */
import type { GlowEffect } from '../../entity-light-types';

const MOST = 16;
const EFFECTS: Record<GlowEffect, number> = { soft: 0, gem: 1, fire: 2, frost: 3, spark: 4 };

export { EFFECTS, MOST };

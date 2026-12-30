/* @layer bridge-wasm @kind types */
import type { SEED_TABLES } from './seed-refusals.constants';

type SeedPart = (typeof SEED_TABLES)[number];

export type { SeedPart };

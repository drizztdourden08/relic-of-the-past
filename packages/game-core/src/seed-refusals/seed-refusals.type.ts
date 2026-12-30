/* @layer bridge-wasm @kind types */
import type { SEED_TABLES } from './seed-refusals.constants';

type SeedTable = (typeof SEED_TABLES)[number];

export type { SeedTable };

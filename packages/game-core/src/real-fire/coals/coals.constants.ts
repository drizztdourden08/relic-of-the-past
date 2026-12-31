/* @layer bridge-wasm @kind constants */
import type { CoalBeat } from './coals.type';

const SPARKS: CoalBeat = { every: 1.9, share: 0.46, wait: 0.85, lasts: 1.05 };
const FLAMES: CoalBeat = { every: 5.3, share: 0.42, wait: 3.9, lasts: 1.3 };
const BREATHS = [{ seconds: 5.9, share: 0.62 }, { seconds: 3.7, share: 0.38 }] as const;
const FLAME_PLACE = { x: 5, up: 8, down: 12 } as const;
const LIFT = { spark: 0.16, flame: 0.24 } as const;
const SEEDS = { spark: 3.7, flame: 11.3, happens: 1.9, wait: 5.1, x: 8.3, y: 13.7 } as const;
const HASH = { step: 127.1, turn: 311.7, factor: 43758.5453 } as const;

export { BREATHS, FLAME_PLACE, FLAMES, HASH, LIFT, SEEDS, SPARKS };

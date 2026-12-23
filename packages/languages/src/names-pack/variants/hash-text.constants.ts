/* @layer shared-storage @kind constants */
const SEED_A = 0xdeadbeef;
const SEED_B = 0x41c6ce57;
const MIX_A = 2654435761;
const MIX_B = 1597334677;
const FOLD_A = 2246822507;
const FOLD_B = 3266489909;
const HIGH_BITS = 2097151;
const HIGH_SCALE = 4294967296;
const BASE = 36;

export { BASE, FOLD_A, FOLD_B, HIGH_BITS, HIGH_SCALE, MIX_A, MIX_B, SEED_A, SEED_B };

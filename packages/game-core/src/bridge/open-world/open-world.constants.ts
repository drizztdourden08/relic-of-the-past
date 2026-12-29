/* @layer bridge-wasm @kind constants */
const OPEN_WORLD_SWITCH = {
  doors: 1,
  dam: 2,
  noBarriers: 4,
  noEnemies: 8,
  noHarm: 16,
  darkFlute: 32,
  floors: 64,
  noLastRoom: 128,
} as const;

export { OPEN_WORLD_SWITCH };
